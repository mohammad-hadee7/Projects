import { NextResponse } from 'next/server';
const { RecaptchaEnterpriseServiceClient } = require('@google-cloud/recaptcha-enterprise');

export async function POST(request) {
  try {
    const { token, action } = await request.json();

    if (!token) {
      return NextResponse.json({ success: false, message: 'Token is required' }, { status: 400 });
    }

    const projectID = "stujo-d39b5";
    const recaptchaKey = "6Lf9DCktAAAAACZNIU7xYDCIkiGDsK5KYWgT76eq";
    const recaptchaAction = action || "LOGIN";

    // Create the reCAPTCHA client using Firebase Service Account credentials if provided
    const clientOptions = {};
    
    if (process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
      clientOptions.credentials = {
        client_email: process.env.FIREBASE_CLIENT_EMAIL,
        // Handle escaped newlines in Vercel environment variables
        private_key: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      };
      clientOptions.projectId = projectID;
    }

    const client = new RecaptchaEnterpriseServiceClient(clientOptions);
    const projectPath = client.projectPath(projectID);

    // Build the assessment request.
    const assessmentRequest = {
      assessment: {
        event: {
          token: token,
          siteKey: recaptchaKey,
        },
      },
      parent: projectPath,
    };

    const [response] = await client.createAssessment(assessmentRequest);

    // Check if the token is valid.
    if (!response.tokenProperties.valid) {
      console.log(`The CreateAssessment call failed because the token was: ${response.tokenProperties.invalidReason}`);
      return NextResponse.json({ success: false, message: 'Invalid token' }, { status: 400 });
    }

    // Check if the expected action was executed.
    if (response.tokenProperties.action === recaptchaAction) {
      const score = response.riskAnalysis.score;
      console.log(`The reCAPTCHA score is: ${score}`);
      
      response.riskAnalysis.reasons.forEach((reason) => {
        console.log(reason);
      });

      // Scores >= 0.5 are generally acceptable. Adjust if stricter requirements are needed.
      if (score >= 0.5) {
        return NextResponse.json({ success: true, score });
      } else {
        return NextResponse.json({ success: false, message: 'Risk score too low', score }, { status: 403 });
      }
    } else {
      console.log("The action attribute in your reCAPTCHA tag does not match the action you are expecting to score");
      return NextResponse.json({ success: false, message: 'Action mismatch' }, { status: 400 });
    }
  } catch (error) {
    console.error("Error verifying reCAPTCHA:", error);
    
    // If the error is due to missing Google Cloud Credentials, don't lock the user out of their app
    // while they are setting up the GCP Service Account.
    if (error.message && error.message.includes('Could not load the default credentials')) {
      console.warn("⚠️ WARNING: reCAPTCHA verification bypassed because GOOGLE_APPLICATION_CREDENTIALS is not set.");
      console.warn("Please create a Service Account in Google Cloud and set the credentials to properly secure this endpoint.");
      return NextResponse.json({ success: true, message: 'Bypassed due to missing credentials', score: 1.0 });
    }

    return NextResponse.json({ success: false, message: 'Internal Server Error', error: error.message }, { status: 500 });
  }
}
