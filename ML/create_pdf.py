import os
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

def generate_pdf():
    pdf_filename = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "sample_headache_report.pdf"))
    doc = SimpleDocTemplate(pdf_filename, pagesize=letter, rightMargin=72, leftMargin=72, topMargin=72, bottomMargin=72)
    
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'TitleStyle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=22,
        textColor=colors.HexColor('#1A365D'),
        spaceAfter=15
    )
    
    section_style = ParagraphStyle(
        'SectionStyle',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=14,
        textColor=colors.HexColor('#2B6CB0'),
        spaceBefore=12,
        spaceAfter=6
    )
    
    body_style = ParagraphStyle(
        'BodyStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        textColor=colors.HexColor('#2D3748'),
        leading=14,
        spaceAfter=8
    )

    story = []
    
    # Header
    story.append(Paragraph("Smart Healthcare Assistant - Sample Report", body_style))
    story.append(Spacer(1, 10))
    story.append(Paragraph("Clinical Report: Chronic Headache Evaluation", title_style))
    story.append(Spacer(1, 10))
    
    # Patient Details
    story.append(Paragraph("<b>Patient Name:</b> John Doe &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <b>Age/Sex:</b> 34 / Male", body_style))
    story.append(Paragraph("<b>Report Date:</b> June 13, 2026 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <b>Status:</b> Outpatient", body_style))
    story.append(Spacer(1, 10))
    
    # Diagnosis
    story.append(Paragraph("1. Diagnosis & Findings", section_style))
    story.append(Paragraph("The patient presents with a recurring throbbing headache on both sides of the forehead, accompanied by mild sensitivity to bright lights. Symptoms are indicative of Chronic Tension-type Headache, with occasional episodes of Migraine without aura.", body_style))
    
    # Medicines
    story.append(Paragraph("2. Prescribed Medications", section_style))
    story.append(Paragraph("• <b>Acetaminophen (Paracetamol) 500mg:</b> Take 1 tablet orally every 6 hours as needed for mild-to-moderate headache episodes (Maximum 3000mg/day).", body_style))
    story.append(Paragraph("• <b>Ibuprofen 400mg:</b> Take 1 tablet orally with meals every 6 hours as needed for severe throbbing pain.", body_style))
    story.append(Paragraph("• <b>Sumatriptan 50mg:</b> Take 1 tablet orally immediately at the onset of migraine symptoms. Do not repeat within 2 hours.", body_style))
    
    # Lifestyle Suggestions
    story.append(Paragraph("3. Lifestyle Suggestions & Guidance", section_style))
    story.append(Paragraph("• Stay well-hydrated by drinking at least 2.5 to 3 liters of water daily.", body_style))
    story.append(Paragraph("• Maintain a strict and regular sleep schedule, aiming for 7-8 hours of restful sleep every night.", body_style))
    story.append(Paragraph("• Track headache frequency, duration, intensity, and potential food/stress triggers in a daily headache diary.", body_style))
    story.append(Paragraph("• Practice relaxation exercises or mindfulness meditation to manage stress levels.", body_style))
    
    # Disclaimer
    story.append(Spacer(1, 20))
    story.append(Paragraph("<font color='#E53E3E'><b>Medical Disclaimer:</b> This document is a clinical simulation for educational testing. Consult a certified medical doctor for actual healthcare diagnosis and prescriptions.</font>", body_style))
    
    doc.build(story)
    print(f"Generated PDF successfully: {pdf_filename}")

if __name__ == "__main__":
    generate_pdf()
