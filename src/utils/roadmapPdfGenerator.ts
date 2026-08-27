import { jsPDF } from 'jspdf';
import { SkillGapAnalysisResult, JobRole, ExtractedResumeData } from '../types';

export interface GeneratePdfOptions {
  analysisResult: SkillGapAnalysisResult;
  targetRole: JobRole;
  userName?: string;
  resumeData?: ExtractedResumeData | null;
}

export function generateRoadmapPdf({
  analysisResult,
  targetRole,
  userName = 'Candidate',
  resumeData
}: GeneratePdfOptions): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let currentY = margin;

  const primaryColor: [number, number, number] = [30, 58, 138]; // Deep Royal Blue (#1e3a8a)
  const secondaryColor: [number, number, number] = [79, 70, 229]; // Indigo (#4f46e5)
  const darkTextColor: [number, number, number] = [15, 23, 42]; // Slate 900
  const mutedTextColor: [number, number, number] = [71, 85, 105]; // Slate 600
  const lightBgColor: [number, number, number] = [248, 250, 252]; // Slate 50
  const borderCol: [number, number, number] = [226, 232, 240]; // Slate 200
  const emeraldColor: [number, number, number] = [16, 185, 129];
  const amberColor: [number, number, number] = [217, 119, 6];

  const candidateName = resumeData?.personalInfo?.name || userName || 'Candidate';

  function checkPageBreak(requiredHeight: number) {
    if (currentY + requiredHeight > pageHeight - 20) {
      doc.addPage();
      currentY = margin;
      drawHeaderBanner(false);
    }
  }

  function drawHeaderBanner(isFirstPage = true) {
    // Top subtle bar
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, pageWidth, 4, 'F');

    if (!isFirstPage) {
      // Small running top header on subsequent pages
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
      doc.text('SkillSphere AI • Personalized Career Learning Roadmap', margin, 10);
      doc.text(`Target: ${targetRole.title}`, pageWidth - margin, 10, { align: 'right' });
      doc.setDrawColor(borderCol[0], borderCol[1], borderCol[2]);
      doc.setLineWidth(0.3);
      doc.line(margin, 12, pageWidth - margin, 12);
      currentY = 18;
    }
  }

  // --- 1. COVER / HEADER SECTION ---
  drawHeaderBanner(true);

  // Brand Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.text('SKILLSPHERE AI • CAREER INTELLIGENCE PLATFORM', margin, currentY + 4);

  // Date
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  doc.text(`Exported: ${dateStr}`, pageWidth - margin, currentY + 4, { align: 'right' });

  currentY += 12;

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
  doc.text('Personalized Career Learning Roadmap', margin, currentY);

  currentY += 7;

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
  doc.text(
    `Custom-calibrated milestone pathway for ${candidateName} targeting ${targetRole.title}`,
    margin,
    currentY
  );

  currentY += 9;

  // Summary Metrics Banner (Card)
  doc.setFillColor(lightBgColor[0], lightBgColor[1], lightBgColor[2]);
  doc.setDrawColor(borderCol[0], borderCol[1], borderCol[2]);
  doc.roundedRect(margin, currentY, contentWidth, 24, 3, 3, 'FD');

  // Metric 1: Target Role
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
  doc.text('TARGET CAREER ROLE', margin + 6, currentY + 6.5);
  doc.setFontSize(10.5);
  doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
  doc.text(targetRole.title, margin + 6, currentY + 13.5);
  doc.setFontSize(7.5);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text(`Salary: ${targetRole.avgSalary} • ${targetRole.demandTrend} Demand`, margin + 6, currentY + 19);

  // Metric 2: Job Readiness Match
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
  doc.text('JOB READINESS MATCH', margin + 64, currentY + 6.5);
  doc.setFontSize(13);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.text(`${analysisResult.jobReadinessScore}%`, margin + 64, currentY + 14.5);
  doc.setFontSize(7.5);
  doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
  doc.text('Skill Alignment', margin + 64, currentY + 19);

  // Metric 3: ATS Score
  const atsScore = analysisResult.resumeReport?.atsScore || 82;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
  doc.text('RESUME ATS SCORE', margin + 114, currentY + 6.5);
  doc.setFontSize(13);
  doc.setTextColor(emeraldColor[0], emeraldColor[1], emeraldColor[2]);
  doc.text(`${atsScore}/100`, margin + 114, currentY + 14.5);
  doc.setFontSize(7.5);
  doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
  doc.text('ATS Optimization', margin + 114, currentY + 19);

  // Metric 4: Roadmap Checkpoints
  const safeRoadmap = Array.isArray(analysisResult?.roadmap) ? analysisResult.roadmap : [];
  const allCheckpoints = safeRoadmap.flatMap(p => Array.isArray(p?.checkpoints) ? p.checkpoints : []);
  const completedCount = allCheckpoints.filter(c => c && c.completed).length;
  const progressPercent = allCheckpoints.length > 0 ? Math.round((completedCount / allCheckpoints.length) * 100) : 0;
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
  doc.text('ROADMAP PROGRESS', margin + 158, currentY + 6.5);
  doc.setFontSize(13);
  doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
  doc.text(`${completedCount}/${allCheckpoints.length}`, margin + 158, currentY + 14.5);
  doc.setFontSize(7.5);
  doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
  doc.text(`${progressPercent}% Completed`, margin + 158, currentY + 19);

  currentY += 30;

  // --- 2. PHASES & MILESTONES SECTION ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
  doc.text('1. Chronological Learning Phases & Milestones', margin, currentY);

  currentY += 7;

  safeRoadmap.forEach((phase, pIdx) => {
    checkPageBreak(45);

    // Phase Container Box Header
    doc.setFillColor(241, 245, 249); // slate-100
    doc.setDrawColor(borderCol[0], borderCol[1], borderCol[2]);
    doc.roundedRect(margin, currentY, contentWidth, 11, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(`PHASE ${phase.phaseNumber || pIdx + 1}: ${phase.title.toUpperCase()}`, margin + 5, currentY + 7.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
    doc.text(`Timeframe: ${phase.durationWeeks ? `${phase.durationWeeks} Weeks` : phase.subtitle}`, pageWidth - margin - 5, currentY + 7.5, { align: 'right' });

    currentY += 15;

    // Phase Objective / Subtitle
    if (phase.objective || phase.subtitle) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
      const objText = phase.objective || phase.subtitle;
      const splitDesc = doc.splitTextToSize(`Objective: ${objText}`, contentWidth);
      doc.text(splitDesc, margin + 2, currentY);
      currentY += splitDesc.length * 4 + 3;
    }

    // Checkpoints list
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
    doc.text('Milestone Checkpoints:', margin + 2, currentY);
    currentY += 5;

    phase.checkpoints.forEach(cp => {
      checkPageBreak(18);

      const statusSymbol = cp.completed ? '[DONE]' : '[TODO]';
      const statusColor: [number, number, number] = cp.completed ? emeraldColor : mutedTextColor;

      // Status mark
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
      doc.text(statusSymbol, margin + 4, currentY);

      // Checkpoint Title & Est Hours
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
      doc.text(cp.title, margin + 17, currentY);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
      doc.text(`${cp.estimatedHours}h est. • ${cp.difficulty}`, pageWidth - margin - 5, currentY, { align: 'right' });

      currentY += 4.5;

      // Checkpoint Description & Resource
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
      const descLine = cp.description || `Focus on ${cp.skill} fundamentals.`;
      const splitCpDesc = doc.splitTextToSize(descLine, contentWidth - 22);
      doc.text(splitCpDesc, margin + 17, currentY);
      currentY += splitCpDesc.length * 3.6 + 1.5;

      if (cp.resourceName) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(7);
        doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
        doc.text(`Recommended: ${cp.resourceName} (${cp.resourceType})`, margin + 17, currentY);
        currentY += 4;
      }
    });

    currentY += 5;
  });

  // --- 3. RECOMMENDED PORTFOLIO PROJECTS SECTION ---
  if (analysisResult.projectRecommendations && analysisResult.projectRecommendations.length > 0) {
    checkPageBreak(60);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
    doc.text('2. Recommended Standout Portfolio Projects', margin, currentY);
    currentY += 7;

    analysisResult.projectRecommendations.forEach((proj, idx) => {
      checkPageBreak(38);

      doc.setFillColor(lightBgColor[0], lightBgColor[1], lightBgColor[2]);
      doc.setDrawColor(borderCol[0], borderCol[1], borderCol[2]);
      doc.roundedRect(margin, currentY, contentWidth, 26, 2, 2, 'FD');

      // Title & Difficulty
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
      doc.text(`${idx + 1}. ${proj.title}`, margin + 5, currentY + 5.5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text(`${proj.difficulty.toUpperCase()} • ${proj.estimatedHours} HOURS`, pageWidth - margin - 5, currentY + 5.5, {
        align: 'right'
      });

      // Description
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
      const splitProjDesc = doc.splitTextToSize(proj.description, contentWidth - 10);
      doc.text(splitProjDesc, margin + 5, currentY + 11.5);

      // Skills Developed & Targeted
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
      const skillsLine = `Target Gap: ${proj.missingSkillTargeted}  |  Demonstrates: ${proj.skillsDeveloped.join(', ')}`;
      doc.text(skillsLine, margin + 5, currentY + 22);

      currentY += 30;
    });
  }

  // --- 4. RESUME OPTIMIZATION KEYWORDS & RECOMMENDATIONS ---
  if (analysisResult.resumeReport) {
    checkPageBreak(50);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
    doc.text('3. Resume Keyword & Action Plan for Interviews', margin, currentY);
    currentY += 7;

    // Missing Keywords to Incorporate
    if (analysisResult.resumeReport.missingKeywords?.length) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(amberColor[0], amberColor[1], amberColor[2]);
      doc.text('Missing High-Impact Industry Keywords to Add:', margin + 2, currentY);
      currentY += 4.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
      const kwLine = analysisResult.resumeReport.missingKeywords.join('  •  ');
      const splitKw = doc.splitTextToSize(kwLine, contentWidth - 4);
      doc.text(splitKw, margin + 4, currentY);
      currentY += splitKw.length * 4 + 4;
    }

    // Top Suggestions
    if (analysisResult.resumeReport.suggestions?.length) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text('Priority Resume Refinements:', margin + 2, currentY);
      currentY += 4.5;

      analysisResult.resumeReport.suggestions.slice(0, 3).forEach((sug, sIdx) => {
        checkPageBreak(12);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
        doc.text(`• [${sug.priority.toUpperCase()}] ${sug.title}:`, margin + 4, currentY);
        currentY += 3.8;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
        const splitSug = doc.splitTextToSize(sug.advice, contentWidth - 10);
        doc.text(splitSug, margin + 8, currentY);
        currentY += splitSug.length * 3.6 + 2;
      });
    }
  }

  // --- FOOTERS ON ALL PAGES ---
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);

    // Footer divider line
    doc.setDrawColor(borderCol[0], borderCol[1], borderCol[2]);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    // Footer Text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(mutedTextColor[0], mutedTextColor[1], mutedTextColor[2]);
    doc.text('SkillSphere AI • See Your Skills. Discover Your Gaps. Build Your Future.', margin, pageHeight - 7);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 7, { align: 'right' });
  }

  // Save the PDF with friendly formatted filename
  const safeCandidateName = candidateName.replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeRoleName = targetRole.title.replace(/[^a-zA-Z0-9_-]/g, '_');
  const fileName = `SkillSphere_Roadmap_${safeCandidateName}_${safeRoleName}.pdf`;

  doc.save(fileName);
}
