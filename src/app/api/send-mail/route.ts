import { Configuration, LettersApi } from "@lob/lob-typescript-sdk";

// Initialize Lob configuration with the API key from .env.local
const config = new Configuration({
  username: process.env.LOB_API_KEY,
});

const lettersApi = new LettersApi(config);

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Send physical letter via Lob API
    const response = await lettersApi.create({
      description: "Medical Appeal Letter - MedAdvocate",
      to: {
        name: data.insuranceName || "Appeals Department",
        address_line1: data.insuranceAddressLine1,
        address_city: data.insuranceCity,
        address_state: data.insuranceState,
        address_zip: data.insuranceZip,
      },
      from: {
        name: data.userName,
        address_line1: data.userAddressLine1,
        address_city: data.userCity,
        address_state: data.userState,
        address_zip: data.userZip,
      },
      file: data.appealLetterHtml, 
      color: false,
      use_type: "operational", // <--- Here is the new required line
      mail_type: "usps_first_class",
    });

    return Response.json({ success: true, trackingId: response.id });
  } catch (error: any) {
    console.error("Lob API Error:", error);
    return Response.json(
      { success: false, error: error.message || "Failed to send mail" },
      { status: 500 }
    );
  }
}