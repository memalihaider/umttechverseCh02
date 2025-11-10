import sharp from 'sharp'
import path from 'path'
import fs from 'fs'

interface CertificateData {
  name: string
  cnic: string
  registrationId: string
}

export async function generateCertificate(
  templatePath: string,
  outputPath: string,
  data: CertificateData
): Promise<string> {
  try {
    // Load the certificate template
    const templateBuffer = fs.readFileSync(templatePath)

    // Create SVG text overlay
    const svgText = `
      <svg width="1200" height="800">
        <defs>
          <style>
            .certificate-text {
              font-family: 'Arial', sans-serif;
              font-weight: bold;
              fill: #1a365d;
            }
            .name-text {
              font-size: 48px;
            }
            .detail-text {
              font-size: 24px;
            }
          </style>
        </defs>
        <!-- Name -->
        <text x="600" y="350" text-anchor="middle" class="certificate-text name-text">
          ${data.name}
        </text>
        <!-- CNIC -->
        <text x="600" y="420" text-anchor="middle" class="certificate-text detail-text">
          CNIC: ${data.cnic}
        </text>
        <!-- Registration ID -->
        <text x="600" y="470" text-anchor="middle" class="certificate-text detail-text">
          Registration ID: ${data.registrationId}
        </text>
      </svg>
    `

    // Composite the text overlay onto the template
    await sharp(templateBuffer)
      .composite([
        {
          input: Buffer.from(svgText),
          top: 0,
          left: 0,
        },
      ])
      .png()
      .toFile(outputPath)

    return outputPath
  } catch (error) {
    console.error('Error generating certificate:', error)
    throw new Error('Failed to generate certificate')
  }
}

// Example usage
async function example() {
  const templatePath = path.join(process.cwd(), 'public', 'certificate-template.png')
  const outputPath = path.join(process.cwd(), 'public', 'generated-certificates', 'cert-001.png')

  // Ensure output directory exists
  const outputDir = path.dirname(outputPath)
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  const certificateData: CertificateData = {
    name: 'John Doe',
    cnic: '12345-1234567-1',
    registrationId: 'TV2026-000123'
  }

  try {
    const resultPath = await generateCertificate(templatePath, outputPath, certificateData)
    console.log('Certificate generated successfully:', resultPath)
  } catch (error) {
    console.error('Failed to generate certificate:', error)
  }
}

// Uncomment to run example
// example()