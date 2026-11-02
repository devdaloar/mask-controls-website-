import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont('Helvetica', 8)
        self.setFillColor(colors.HexColor('#64748B'))
        
        # Header (pages > 1)
        if self._pageNumber > 1:
            self.drawString(54, 750, 'MASK Control Systems Ltd — Technical Infrastructure & Handover Guide')
            self.setStrokeColor(colors.HexColor('#CBD5E1'))
            self.setLineWidth(0.5)
            self.line(54, 742, 558, 742)
            
        # Footer
        self.setStrokeColor(colors.HexColor('#E2E8F0'))
        self.setLineWidth(0.5)
        self.line(54, 45, 558, 45)
        
        self.drawString(54, 32, 'CONFIDENTIAL — Prepared for Anthony Halsall (Director, MASK Control Systems Ltd)')
        page_text = f'Page {self._pageNumber} of {page_count}'
        self.drawRightString(558, 32, page_text)
        self.restoreState()

def build_pdf(filename):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )
    
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=colors.HexColor('#0F172A'),
        spaceAfter=4
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor('#475569'),
        spaceAfter=12
    )
    
    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=11,
        spaceAfter=5
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#334155'),
        spaceAfter=5
    )
    
    bold_body = ParagraphStyle(
        'BoldBody',
        parent=body_style,
        fontName='Helvetica-Bold'
    )
    
    callout_text = ParagraphStyle(
        'CalloutText',
        parent=body_style,
        fontSize=8,
        leading=11.5,
        textColor=colors.HexColor('#1E293B')
    )
    
    code_text = ParagraphStyle(
        'CodeText',
        parent=body_style,
        fontName='Courier',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor('#0F172A')
    )

    story = []
    
    # Document Header Box
    header_data = [
        [
            Paragraph('<b>MASK CONTROL SYSTEMS LTD</b><br/><font size="7.5" color="#64748B">Industrial Automation & Control Systems Engineering</font>', styles['Normal']),
            Paragraph('<b>TECHNICAL HANDOVER & ACCESS GUIDE</b><br/><font size="7.5" color="#0284C7">Official Project Documentation</font>', ParagraphStyle('RightH', parent=styles['Normal'], alignment=2))
        ]
    ]
    header_table = Table(header_data, colWidths=[280, 224])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(header_table)
    story.append(HRFlowable(width='100%', thickness=1.5, color=colors.HexColor('#0F172A'), spaceBefore=2, spaceAfter=10))
    
    # Title & Metadata
    story.append(Paragraph('Technical Infrastructure & Access Handover', title_style))
    story.append(Paragraph('Complete documentation for website build, cloud hosting, form submissions portal, tracking architecture, and future MCSL Technical Services deployment.', subtitle_style))
    
    # Meta Summary Box
    summary_data = [
        [Paragraph('<b>Target Domain:</b>', bold_body), Paragraph('https://maskcontrols.com/ & www.maskcontrols.com', body_style),
         Paragraph('<b>Date:</b>', bold_body), Paragraph('November 2026', body_style)],
        [Paragraph('<b>Client / Owner:</b>', bold_body), Paragraph('Anthony Halsall (Ahalsall@maskcontrols.com)', body_style),
         Paragraph('<b>Status:</b>', bold_body), Paragraph('<font color="#059669"><b>100% Production Live</b></font>', body_style)],
        [Paragraph('<b>Engineering Team:</b>', bold_body), Paragraph('Senior Full-Stack & Systems Architecture', body_style),
         Paragraph('<b>Build Type:</b>', bold_body), Paragraph('Next.js 16 Enterprise Static (SSG)', body_style)],
    ]
    summary_table = Table(summary_data, colWidths=[95, 200, 55, 154])
    summary_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ]))
    story.append(summary_table)
    story.append(Spacer(1, 8))
    
    # SECTION 1: How the Site is Built & Hosted
    story.append(Paragraph('1. Web Architecture & Cloud Hosting (Cloudflare Pages)', h1_style))
    story.append(Paragraph(
        'The new website was completely re-architected from legacy WordPress into an ultra-modern <b>Next.js 16 Static Site Generation (SSG)</b> platform. '
        'This completely eliminates database bloat, plugin vulnerabilities, and slow server response times.',
        body_style
    ))
    
    host_data = [
        [Paragraph('<b>Hosting Platform:</b>', bold_body), Paragraph('<b>Cloudflare Pages</b> (Distributed across 330+ Global Edge Data Centers)', body_style)],
        [Paragraph('<b>Account / Login:</b>', bold_body), Paragraph('Hosted directly inside your corporate Cloudflare account: <b>Ahalsall@maskcontrols.com</b>', body_style)],
        [Paragraph('<b>Cloudflare Dashboard:</b>', bold_body), Paragraph('<font color="#0284C7"><u>https://dash.cloudflare.com/</u></font> ➔ Workers & Pages ➔ <b>mask-controls-website</b>', body_style)],
        [Paragraph('<b>DNS & Nameservers:</b>', bold_body), Paragraph('Gandi domain delegated to Cloudflare Nameservers (norm.ns.cloudflare.com & tess.ns.cloudflare.com)', body_style)],
        [Paragraph('<b>Corporate Email:</b>', bold_body), Paragraph('<b>Microsoft Office 365 Outlook</b> records (MX, SPF, DKIM selector1/selector2, DMARC) 100% active with zero downtime.', body_style)],
        [Paragraph('<b>Security & SSL:</b>', bold_body), Paragraph('Anycast Edge CDN, Google Trust Services SSL Certificate (TLS 1.3), Auto-Minify, DDoS Protection.', body_style)],
    ]
    host_table = Table(host_data, colWidths=[130, 374])
    host_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (0,-1), colors.HexColor('#F1F5F9')),
        ('BACKGROUND', (1,0), (1,-1), colors.HexColor('#FFFFFF')),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    story.append(host_table)
    story.append(Spacer(1, 8))
    
    # SECTION 2: Source Code Repository
    story.append(Paragraph('2. Source Code Repository & Version Control (GitHub)', h1_style))
    story.append(Paragraph(
        'The entire codebase (all 35 static pages, bespoke graphics, CSS animations, and tracking components) is securely version-controlled on GitHub. '
        'Access has already been shared with your email address.',
        body_style
    ))
    git_data = [
        [Paragraph('<b>GitHub Repository:</b>', bold_body), Paragraph('<font color="#0284C7"><u>https://github.com/devdaloar/mask-controls-website-</u></font>', body_style)],
        [Paragraph('<b>Access Status:</b>', bold_body), Paragraph('Repository invitation sent directly to your email. Full collaborator / admin permissions granted.', body_style)],
        [Paragraph('<b>Local Backup:</b>', bold_body), Paragraph('Committed on branch <b>main</b> with all source files, documentation, and configuration trees.', body_style)],
    ]
    git_table = Table(git_data, colWidths=[130, 374])
    git_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (0,-1), colors.HexColor('#F1F5F9')),
        ('BACKGROUND', (1,0), (1,-1), colors.HexColor('#FFFFFF')),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(git_table)
    story.append(Spacer(1, 8))

    # SECTION 3: Form Submissions Handling & Central Portal Access
    story.append(Paragraph('3. Form Inquiries & Submissions (Centralized Web3Forms Portal)', h1_style))
    story.append(Paragraph(
        '<b>How Form Submissions are Handled:</b><br/>'
        'Instead of using vulnerable WordPress form plugins (which attract massive bot spam and slow down databases), '
        'the forms are powered by a lightweight, enterprise-grade serverless gateway (<b>Web3Forms</b>). '
        'Every technical inquiry submitted on the website is instantly TLS-encrypted and delivered directly to your corporate inbox (<b>Ahalsall@maskcontrols.com</b>).',
        body_style
    ))
    
    # Web3Forms Credentials Box
    cred_title = Paragraph('<b>MASTER FORM SUBMISSIONS LOGIN (MASK, MCSL &amp; PURATHERM)</b>', ParagraphStyle('CT', parent=bold_body, textColor=colors.HexColor('#0F172A'), alignment=1))
    cred_data = [
        [cred_title, ''],
        [Paragraph('<b>Submission Portal URL:</b>', bold_body), Paragraph('<font color="#0284C7"><b><u>https://app.web3forms.com/</u></b></font>', body_style)],
        [Paragraph('<b>Master Login Email:</b>', bold_body), Paragraph('<b>devdaloar@gmail.com</b>', body_style)],
        [Paragraph('<b>Master Password:</b>', bold_body), Paragraph('<b>Xyz12345@psdhsabbir8384</b>', code_text)],
        [Paragraph('<b>Brands Accessible:</b>', bold_body), Paragraph('<b>MASK Control Systems</b>, <b>MCSL Technical Services</b>, and <b>Puratherm</b>', body_style)],
        [Paragraph('<b>Features Inside:</b>', bold_body), Paragraph('Searchable inquiry database, CSV/Excel lead exports, delivery logs, spam filtering.', body_style)],
    ]
    cred_table = Table(cred_data, colWidths=[130, 374])
    cred_table.setStyle(TableStyle([
        ('SPAN', (0,0), (1,0)),
        ('BACKGROUND', (0,0), (1,0), colors.HexColor('#E0F2FE')),
        ('BACKGROUND', (0,1), (0,-1), colors.HexColor('#F8FAFC')),
        ('BACKGROUND', (1,1), (1,-1), colors.HexColor('#FFFFFF')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#0284C7')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('TOPPADDING', (0,0), (-1,-1), 4.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4.5),
        ('LEFTPADDING', (0,0), (-1,-1), 7),
        ('RIGHTPADDING', (0,0), (-1,-1), 7),
        ('ALIGN', (0,0), (1,0), 'CENTER'),
    ]))
    story.append(cred_table)
    story.append(Spacer(1, 6))
    
    # Note on Outlook Spam / Junk
    note_box_data = [
        [
            Paragraph('<b>Important Note on Notification Emails:</b><br/>'
                      'Every inquiry is delivered straight to <b>Ahalsall@maskcontrols.com</b>. '
                      'Because Microsoft 365 / Outlook employs aggressive spam filtering for external automated gateways, '
                      'please inspect your <b>Junk / Spam Email folder</b> for any email from <i>Web3Forms</i> and click <b>"Never Block Sender"</b>. '
                      'Once whitelisted, all client inquiries will land cleanly in your Primary Inbox.',
                      callout_text)
        ]
    ]
    note_box = Table(note_box_data, colWidths=[504])
    note_box.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#FFFBEB')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#F59E0B')),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 7),
        ('RIGHTPADDING', (0,0), (-1,-1), 7),
    ]))
    story.append(note_box)
    story.append(Spacer(1, 8))

    # SECTION 4: Standardized Architecture for Upcoming MCSL Site
    story.append(Paragraph('4. Standardization for Upcoming MCSL Technical Services Website', h1_style))
    story.append(Paragraph(
        'As agreed, we will replicate this exact high-performance stack for the upcoming <b>MCSL Technical Services</b> website project:<br/>'
        '• <b>Unified Framework:</b> Next.js 16 SSG for instant loading and elite industrial aesthetics.<br/>'
        '• <b>Unified Cloud Hosting:</b> Deployed to Cloudflare Pages alongside MASK for zero server management overhead.<br/>'
        '• <b>Unified Form Management:</b> Handled through the same central Web3Forms dashboard above, keeping all your group inquiries (MASK, MCSL, Puratherm) centralized in one single management interface.',
        body_style
    ))
    story.append(Spacer(1, 8))

    # SECTION 5: Lead & Conversion Tracking Suite
    story.append(Paragraph('5. Production Lead Tracking & Google Ads Architecture', h1_style))
    track_data = [
        [Paragraph('<b>Google Tag Manager:</b>', bold_body), Paragraph('Container ID: <b>GTM-WDM2MGXT</b> (Published Version 21)', body_style)],
        [Paragraph('<b>Google Analytics 4:</b>', bold_body), Paragraph('Property ID: <b>G-6Y1EPD52EF</b> (Live Realtime Event Stream)', body_style)],
        [Paragraph('<b>Google Ads Tracking:</b>', bold_body), Paragraph('Account: <b>AW-979467220</b> — All 3 primary conversion goals live:<br/>'
                                                                      '1. <b>Submit Lead Form</b> (cEfSCPeQmMccENT3hdMD)<br/>'
                                                                      '2. <b>Click to Call</b> (WQQhCOvdyq8dENT3hdMD)<br/>'
                                                                      '3. <b>WhatsApp Direct Chat</b> (B1v2CKy-9MkcENT3hdMD)', body_style)],
        [Paragraph('<b>Google Looker Studio:</b>', bold_body), Paragraph('Executive 2-page live dashboard tracking Monthly Leads, Geography (UK #1), Channels (Paid vs Organic), and Google Search Console queries.', body_style)],
    ]
    track_table = Table(track_data, colWidths=[130, 374])
    track_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (0,-1), colors.HexColor('#F1F5F9')),
        ('BACKGROUND', (1,0), (1,-1), colors.HexColor('#FFFFFF')),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    story.append(track_table)
    
    doc.build(story, canvasmaker=NumberedCanvas)
    print('PDF generated successfully at:', filename)

if __name__ == '__main__':
    out1 = 'd:/MASK/MASK_Controls_System_Access_Handover.pdf'
    out2 = 'C:/Users/PC/.gemini/antigravity/brain/4208d442-ad62-4ab2-96a0-bc8e6cf99db3/MASK_Controls_System_Access_Handover.pdf'
    build_pdf(out1)
    build_pdf(out2)
