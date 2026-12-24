import fs from 'node:fs';
import PDFDocument from 'pdfkit';
import type { Course } from '../src/data/courses';
import { contact } from '../src/site';

const DARK = '#111827';
const GREY = '#374151';
const YELLOW = '#f9df54';

// The built-in PDF fonts have no rupee sign
const pdfText = (text: string) => text.replace(/₹\s*/g, 'Rs. ');

/** Writes a one-page A4 brochure for a course */
export const writeBrochure = (course: Course, file: string) =>
  new Promise<void>((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 50,
      info: { Title: `${course.title} | BoldWings`, Author: 'BoldWings' },
    });
    const output = fs.createWriteStream(file);
    output.on('finish', () => resolve());
    output.on('error', reject);
    doc.on('error', reject);
    doc.pipe(output);

    const left = 50;
    const width = doc.page.width - 100;

    doc.rect(0, 0, doc.page.width, 135).fill(DARK);
    doc.image('public/logo.png', left, 24, { width: 42 });
    doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(15).text('BoldWings', left + 52, 38);
    doc.fillColor(YELLOW).fontSize(23).text(course.title, left, 82, { width });

    doc.fillColor(GREY).font('Helvetica').fontSize(11).text(course.overview, left, 158, { width, lineGap: 3 });

    const factsTop = doc.y + 16;
    const facts = [
      ['Duration', course.duration],
      ['Eligibility', course.eligibility],
      ['Fee', pdfText(course.fee)],
      ['Next batch', course.nextBatch],
    ];
    const factWidth = width / facts.length;
    doc.rect(left, factsTop, width, 52).fill('#fef9e0');
    facts.forEach(([label, value], index) => {
      const x = left + index * factWidth + 10;
      doc.fillColor(GREY).font('Helvetica').fontSize(9).text(label, x, factsTop + 11, { width: factWidth - 14 });
      doc.fillColor(DARK).font('Helvetica-Bold').fontSize(10.5).text(value, x, factsTop + 26, { width: factWidth - 14 });
    });

    doc.fillColor(DARK).fontSize(15).text('What you will learn', left, factsTop + 74);
    doc.moveDown(0.5);
    course.modules.forEach((module, index) => {
      doc.fillColor(DARK).font('Helvetica-Bold').fontSize(11.5).text(`${index + 1}. ${module.title}`, left);
      doc.fillColor(GREY).font('Helvetica').fontSize(10.5).text(module.points.join(', '), left + 15, doc.y + 2, {
        width: width - 15,
      });
      doc.moveDown(0.6);
    });

    doc.moveDown(0.4);
    doc.fillColor(DARK).font('Helvetica-Bold').fontSize(15).text('Where it can lead', left);
    doc.fillColor(GREY).font('Helvetica').fontSize(11).text(course.careers.join(', '), left, doc.y + 5, { width });

    const footerTop = doc.page.height - 115;
    doc.moveTo(left, footerTop).lineTo(left + width, footerTop).lineWidth(2).stroke(YELLOW);
    doc.fillColor(DARK).font('Helvetica-Bold').fontSize(11).text('Talk to our team', left, footerTop + 12);
    doc
      .fillColor(GREY)
      .font('Helvetica')
      .fontSize(10)
      .text(`${contact.phones[0]}   |   ${contact.email}`, left, footerTop + 28)
      .text(contact.campuses[0].address, left, footerTop + 43);

    doc.end();
  });
