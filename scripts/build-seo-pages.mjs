import fs from 'fs';
import path from 'path';

const ROOT = 'C:/Users/intis/.gemini/antigravity/scratch/admission-helpline';
const INDEX_PATH = path.join(ROOT, 'index.html');
const SITEMAP_PATH = path.join(ROOT, 'sitemap.xml');
const UNI_DIR = path.join(ROOT, 'university');
const ORIGIN = 'https://admissionhelpline.vercel.app';

const html = fs.readFileSync(INDEX_PATH, 'utf8');

function extractConst(name, openChar, closeChar) {
  const marker = `const ${name} = ${openChar}`;
  const startIdx = html.indexOf(marker);
  if (startIdx === -1) throw new Error(`Missing ${name}`);
  const objStart = startIdx + `const ${name} = `.length;
  const endToken = `\n    ${closeChar};`;
  const endIdx = html.indexOf(endToken, objStart);
  if (endIdx === -1) throw new Error(`Missing end token for ${name}`);
  const literal = html.slice(objStart, endIdx + `\n    ${closeChar}`.length);
  return new Function(`return (${literal});`)();
}

const DEFAULT_UNIVERSITIES = extractConst('DEFAULT_UNIVERSITIES', '[', ']');
const EN_UNI_META = extractConst('EN_UNI_META', '{', '}');
const UNIVERSITY_LOGOS = extractConst('UNIVERSITY_LOGOS', '{', '}');

// 23 Additional Public Universities participating in GST Cluster (15) & Agricultural Cluster (8)
// (Note: MBSTU, NSTU, JUST, PUST, PSTU, BSMRSTU are already primary entries in DEFAULT_UNIVERSITIES)
const CLUSTER_CONSTITUENTS = [
  // GST Cluster Participating Public Universities
  { id: 'iu', parentId: 'gst', short: 'IU', nameBn: 'ইসলামী বিশ্ববিদ্যালয় (কুষ্টিয়া)', nameEn: 'Islamic University, Bangladesh', officialUrl: 'https://www.iu.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Kushtia', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'ku', parentId: 'gst', short: 'KU', nameBn: 'খুলনা বিশ্ববিদ্যালয়', nameEn: 'Khulna University', officialUrl: 'https://ku.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Khulna', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'cou', parentId: 'gst', short: 'CoU', nameBn: 'কুমিল্লা বিশ্ববিদ্যালয়', nameEn: 'Comilla University', officialUrl: 'https://www.cou.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Cumilla', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'jkkniu', parentId: 'gst', short: 'JKKNIU', nameBn: 'জাতীয় কবি কাজী নজরুল ইসলাম বিশ্ববিদ্যালয়', nameEn: 'Jatiya Kabi Kazi Nazrul Islam University', officialUrl: 'https://jkkniu.edu.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Trishal, Mymensingh', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'brur', parentId: 'gst', short: 'BRUR', nameBn: 'বেগম রোকেয়া বিশ্ববিদ্যালয় (রংপুর)', nameEn: 'Begum Rokeya University, Rangpur', officialUrl: 'https://brur.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Rangpur', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'bu', parentId: 'gst', short: 'BU', nameBn: 'বরিশাল বিশ্ববিদ্যালয়', nameEn: 'University of Barishal', officialUrl: 'https://bu.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Barishal', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'rub', parentId: 'gst', short: 'RUB', nameBn: 'রবীন্দ্র বিশ্ববিদ্যালয়, বাংলাদেশ', nameEn: 'Rabindra University, Bangladesh', officialUrl: 'https://www.rub.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Sirajganj', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'bdu', parentId: 'gst', short: 'BDU / UFTB', nameBn: 'গাজীপুর ডিজিটাল ইউনিভার্সিটি (BDU)', nameEn: 'University of Frontier Technology (formerly BDU)', officialUrl: 'https://bdu.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Kaliakoir, Gazipur', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'shu', parentId: 'gst', short: 'SHU / NEU', nameBn: 'নেত্রকোণা বিশ্ববিদ্যালয়', nameEn: 'Netrokona University', officialUrl: 'https://neu.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Netrokona', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'rmstu', parentId: 'gst', short: 'RMSTU', nameBn: 'রাঙ্গামাটি বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়', nameEn: 'Rangamati Science and Technology University', officialUrl: 'https://rmstu.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Rangamati', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'bsfmstu', parentId: 'gst', short: 'JSTU / BSFMSTU', nameBn: 'জামালপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়', nameEn: 'Jamalpur Science and Technology University', officialUrl: 'https://www.bsfmstu.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Jamalpur', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'sstu', parentId: 'gst', short: 'SSTU', nameBn: 'সুনামগঞ্জ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়', nameEn: 'Sunamganj Science and Technology University', officialUrl: 'https://sstu.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Sunamganj', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'kishoreganj', parentId: 'gst', short: 'KU (Kishoreganj)', nameBn: 'কিশোরগঞ্জ বিশ্ববিদ্যালয়', nameEn: 'Kishoreganj University', officialUrl: 'https://bsmru.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Kishoreganj', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'cstu', parentId: 'gst', short: 'CSTU', nameBn: 'চাঁদপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়', nameEn: 'Chandpur Science and Technology University', officialUrl: 'https://cstu.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Chandpur', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },
  { id: 'prstu', parentId: 'gst', short: 'PRSTU', nameBn: 'পিরোজপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়', nameEn: 'Pirojpur Science and Technology University', officialUrl: 'https://prstu.ac.bd/', applyUrl: 'https://gstadmission.ac.bd/', city: 'Pirojpur', clusterName: 'GST গুচ্ছ (General, Science & Technology)' },

  // Agricultural Cluster Participating Public Universities (ACAS)
  { id: 'bau', parentId: 'agri', short: 'BAU', nameBn: 'বাংলাদেশ কৃষি বিশ্ববিদ্যালয় (ময়মনসিংহ)', nameEn: 'Bangladesh Agricultural University', officialUrl: 'https://www.bau.edu.bd/', applyUrl: 'https://acas.edu.bd/', city: 'Mymensingh', clusterName: 'কৃষি গুচ্ছ (Agricultural Cluster - ACAS)' },
  { id: 'sau', parentId: 'agri', short: 'SAU', nameBn: 'শেরেবাংলা কৃষি বিশ্ববিদ্যালয় (ঢাকা)', nameEn: 'Sher-e-Bangla Agricultural University', officialUrl: 'https://www.sau.edu.bd/', applyUrl: 'https://acas.edu.bd/', city: 'Dhaka', clusterName: 'কৃষি গুচ্ছ (Agricultural Cluster - ACAS)' },
  { id: 'gau', parentId: 'agri', short: 'GAU', nameBn: 'গাজীপুর কৃষি বিশ্ববিদ্যালয় (সাবেক BSMRAU)', nameEn: 'Gazipur Agricultural University (formerly BSMRAU)', officialUrl: 'https://gau.edu.bd/', applyUrl: 'https://acas.edu.bd/', city: 'Gazipur', clusterName: 'কৃষি গুচ্ছ (Agricultural Cluster - ACAS)' },
  { id: 'cvasu', parentId: 'agri', short: 'CVASU', nameBn: 'চট্টগ্রাম ভেটেরিনারি ও অ্যানিম্যাল সাইন্সেস বিশ্ববিদ্যালয়', nameEn: 'Chattogram Veterinary and Animal Sciences University', officialUrl: 'https://cvasu.ac.bd/', applyUrl: 'https://acas.edu.bd/', city: 'Chattogram', clusterName: 'কৃষি গুচ্ছ (Agricultural Cluster - ACAS)' },
  { id: 'sylhet-agri', parentId: 'agri', short: 'Sylhet Agri', nameBn: 'সিলেট কৃষি বিশ্ববিদ্যালয়', nameEn: 'Sylhet Agricultural University', officialUrl: 'https://sau.ac.bd/', applyUrl: 'https://acas.edu.bd/', city: 'Sylhet', clusterName: 'কৃষি গুচ্ছ (Agricultural Cluster - ACAS)' },
  { id: 'kau', parentId: 'agri', short: 'KAU', nameBn: 'খুলনা কৃষি বিশ্ববিদ্যালয়', nameEn: 'Khulna Agricultural University', officialUrl: 'https://kau.ac.bd/', applyUrl: 'https://acas.edu.bd/', city: 'Khulna', clusterName: 'কৃষি গুচ্ছ (Agricultural Cluster - ACAS)' },
  { id: 'hau', parentId: 'agri', short: 'HAU', nameBn: 'হবিগঞ্জ কৃষি বিশ্ববিদ্যালয়', nameEn: 'Habiganj Agricultural University', officialUrl: 'https://hau.ac.bd/', applyUrl: 'https://acas.edu.bd/', city: 'Habiganj', clusterName: 'কৃষি গুচ্ছ (Agricultural Cluster - ACAS)' },
  { id: 'kurigram-agri', parentId: 'agri', short: 'Kurigram Agri', nameBn: 'কুড়িগ্রাম কৃষি বিশ্ববিদ্যালয়', nameEn: 'Kurigram Agricultural University', officialUrl: 'https://kuriau.edu.bd/', applyUrl: 'https://acas.edu.bd/', city: 'Kurigram', clusterName: 'কৃষি গুচ্ছ (Agricultural Cluster - ACAS)' }
];

function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/<\//g, '<\\/');
}

function computeStatus(startDate, lastDate) {
  const today = '2026-12-15';
  if (!lastDate) return { status: 'upcoming', labelBn: 'বিজ্ঞপ্তি প্রকাশিতব্য (TBA)', labelEn: 'Upcoming Circular (TBA)', tone: 'bg-sky-50 text-sky-700 border-sky-200' };
  if (today > lastDate) return { status: 'ended', labelBn: 'আবেদনের সময় শেষ (Closed)', labelEn: 'Application Closed', tone: 'bg-stone-100 text-stone-700 border-stone-200' };
  if (startDate && today < startDate) return { status: 'upcoming', labelBn: 'আসন্ন আবেদন (Upcoming)', labelEn: 'Upcoming Application', tone: 'bg-sky-50 text-sky-700 border-sky-200' };
  return { status: 'ongoing', labelBn: 'আবেদন চলছে (Ongoing)', labelEn: 'Ongoing Application', tone: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
}

function computeAdmitState(u) {
  const today = '2026-12-15';
  const live = Boolean(u.admitStartDate && today >= u.admitStartDate && (!u.admitEndDate || today <= u.admitEndDate));
  return {
    live,
    url: u.admitUrl || u.applyUrl || u.officialUrl,
    noteBn: u.admitNoteBn || 'পরীক্ষার আগে পোর্টাল থেকে ডাউনলোড করা যাবে',
    noteEn: u.admitNoteEn || 'Available before exam on official portal'
  };
}

const byId = Object.fromEntries(DEFAULT_UNIVERSITIES.map(u => [u.id, u]));

// Build unified 53-page list
const ALL_PAGES = [
  ...DEFAULT_UNIVERSITIES.map(u => {
    const en = EN_UNI_META[u.id] || {};
    return {
      slug: u.id,
      parentId: u.id,
      short: u.short,
      nameBn: u.nameBn,
      nameEn: u.nameEn,
      category: u.category,
      startDate: u.startDate || '',
      lastDate: u.lastDate || '',
      examDateBn: u.examDate,
      examDateEn: en.examDate || u.examDate,
      feeBn: u.fee,
      feeEn: en.fee || u.fee,
      admitStartDate: u.admitStartDate || '',
      admitEndDate: u.admitEndDate || '',
      admitNoteBn: u.admitNote || '',
      admitNoteEn: en.admitNote || u.admitNote || '',
      admitUrl: u.admitUrl || u.applyUrl || u.officialUrl,
      resultPublished: u.resultStatus === 'published',
      resultDateBn: u.resultDate || 'ফলাফল প্রকাশ হলে এখান থেকে দেখা যাবে',
      resultDateEn: en.resultDate || u.resultDate || 'Result portal activates once published',
      resultUrl: u.resultUrl || u.officialUrl || u.applyUrl,
      unitsBn: u.units,
      unitsEn: en.units || u.units,
      eligibilityBn: u.eligibility,
      eligibilityEn: en.eligibility || u.eligibility,
      applyUrl: u.applyUrl,
      officialUrl: u.officialUrl,
      pdfUrl: u.pdfUrl || u.officialUrl,
      logoPath: UNIVERSITY_LOGOS[u.id] || '',
      constituents: u.constituents || [],
      isConstituent: false
    };
  }),
  ...CLUSTER_CONSTITUENTS.map(c => {
    const p = byId[c.parentId];
    const pEn = EN_UNI_META[c.parentId] || {};
    return {
      slug: c.id,
      parentId: c.parentId,
      short: c.short,
      nameBn: c.nameBn,
      nameEn: c.nameEn,
      category: `${p.category} (${c.city})`,
      startDate: p.startDate || '',
      lastDate: p.lastDate || '',
      examDateBn: p.examDate,
      examDateEn: pEn.examDate || p.examDate,
      feeBn: p.fee,
      feeEn: pEn.fee || p.fee,
      admitStartDate: p.admitStartDate || '',
      admitEndDate: p.admitEndDate || '',
      admitNoteBn: p.admitNote || '',
      admitNoteEn: pEn.admitNote || p.admitNote || '',
      admitUrl: p.admitUrl || c.applyUrl,
      resultPublished: p.resultStatus === 'published',
      resultDateBn: p.resultDate || 'ফলাফল প্রকাশ হলে এখান থেকে দেখা যাবে',
      resultDateEn: pEn.resultDate || p.resultDate || 'Result portal activates once published',
      resultUrl: p.resultUrl || c.applyUrl,
      unitsBn: `${c.short} অনার্স ভর্তি — ${p.units}`,
      unitsEn: `${c.short} Undergraduate Admission via ${p.short} — ${pEn.units || p.units}`,
      eligibilityBn: `${c.nameBn} (${c.city}) ২০২৬–২৭ সেশনে ${c.clusterName}-এর মাধ্যমে ভর্তি কার্যক্রম পরিচালনা করবে। ${p.eligibility}`,
      eligibilityEn: `${c.nameEn} (${c.short}, ${c.city}) admits undergraduate students for 2026–27 via ${c.parentId === 'gst' ? 'GST Cluster (gstadmission.ac.bd)' : 'Agricultural Cluster ACAS (acas.edu.bd)'}. ${pEn.eligibility || p.eligibility}`,
      applyUrl: c.applyUrl,
      officialUrl: c.officialUrl,
      pdfUrl: c.applyUrl,
      logoPath: UNIVERSITY_LOGOS[c.parentId] || '',
      parentShort: p.short,
      parentNameBn: p.nameBn,
      parentNameEn: p.nameEn,
      city: c.city,
      constituents: [],
      isConstituent: true
    };
  })
];

// Clean output directory completely so deleted slugs don't linger
if (fs.existsSync(UNI_DIR)) {
  fs.rmSync(UNI_DIR, { recursive: true, force: true });
}
fs.mkdirSync(UNI_DIR, { recursive: true });

const relatedQuickLinks = ALL_PAGES.slice(0, 18)
  .map(p => `<a href="/university/${p.slug}" class="px-3 py-1.5 rounded-lg bg-paper border border-line text-xs font-semibold text-ink hover:border-brand-600 hover:text-brand-700 transition">${esc(p.short)} Admission</a>`)
  .join('\n          ');

const prioritySitemapList = [];

for (const u of ALL_PAGES) {
  const canonicalUrl = `${ORIGIN}/university/${u.slug}`;
  const st = computeStatus(u.startDate, u.lastDate);
  const adm = computeAdmitState(u);
  const startLabel = u.startDate || (st.status === 'ongoing' ? 'Open Now (চলমান)' : 'TBA (প্রকাশিতব্য)');
  const endLabel = u.lastDate || 'TBA (প্রকাশিতব্য)';

  const title = `${u.short} Admission 2026–27 | ${u.nameEn} (${u.nameBn}) Circular, Dates & Apply Link — Admission Helpline`;
  const desc = `${u.nameEn} (${u.nameBn}) Admission 2026–27: Application ${startLabel} to ${endLabel} (${st.labelEn}). Exam: ${u.examDateEn}. Fee: ${u.feeEn}. ${u.eligibilityEn}`.slice(0, 300);
  const keywords = [
    u.short, `${u.short} admission`, `${u.short} admission 2026-27`, `${u.short} admission circular`,
    u.nameEn, `${u.nameEn} admission`, u.nameBn, `${u.nameBn} ভর্তি বিজ্ঞপ্তি`,
    'university admission bangladesh', 'admission helpline', 'ভর্তি বিজ্ঞপ্তি ২০২৬-২৭'
  ].join(', ');

  const logoAbs = u.logoPath ? `${ORIGIN}${u.logoPath}` : `${ORIGIN}/assets/og-banner.png`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Admission Helpline', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: u.category, item: `${ORIGIN}/?tab=circulars` },
          { '@type': 'ListItem', position: 3, name: `${u.short} Admission 2026–27`, item: canonicalUrl }
        ]
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: `${u.nameEn} (${u.nameBn}) Undergraduate Admission 2026–27`,
        alternateName: [u.short, u.nameBn, u.nameEn],
        description: desc,
        url: canonicalUrl,
        recognizedBy: {
          '@type': 'CollegeOrUniversity',
          name: u.nameEn,
          alternateName: u.nameBn,
          url: u.officialUrl,
          logo: logoAbs
        }
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `What is the ${u.short} (${u.nameEn}) 2026–27 admission application deadline?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Application window for ${u.nameEn} (${u.short}) is ${startLabel} to ${endLabel} (Status: ${st.labelEn}). Official admission portal: ${u.applyUrl || u.officialUrl}.`
            }
          },
          {
            '@type': 'Question',
            name: `When is the ${u.short} admission test date and how much is the fee?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Scheduled exam date: ${u.examDateEn}. Application fee: ${u.feeEn}. Units/Faculties: ${u.unitsEn}.`
            }
          },
          {
            '@type': 'Question',
            name: `How to prepare 300×300 photo and signature for ${u.short} admission form?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Use the free client-side Image Editor Studio on Admission Helpline (${ORIGIN}/?tab=my-profile) to crop, resize to 300x300 px or 300x80 px, compress under required KB caps, and save your SSC/HSC records safely.`
            }
          }
        ]
      }
    ]
  };

  const clusterMembersHtml = (u.constituents && u.constituents.length)
    ? `<div class="bg-paper border border-line rounded-xl p-4 space-y-2">
         <h2 class="text-sm font-bold text-brand-700">Participating Universities (${u.constituents.length}) — Dedicated Pages</h2>
         <div class="flex flex-wrap gap-2">
           ${ALL_PAGES.filter(x => x.parentId === u.slug && x.isConstituent).map(x => `<a href="/university/${x.slug}" class="px-2.5 py-1 rounded-lg bg-white border border-line text-xs font-semibold text-ink hover:border-brand-600 hover:text-brand-700">${esc(x.short)} (${esc(x.city)})</a>`).join(' ')}
         </div>
         <ul class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-muted pt-1">
           ${u.constituents.map(c => `<li>• ${esc(c)}</li>`).join('')}
         </ul>
       </div>`
    : '';

  const parentNoticeHtml = u.isConstituent
    ? `<div class="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900">
         <strong>ক্লাস্টার তথ্য:</strong> ${esc(u.nameBn)} ২০২৬–২৭ শিক্ষাবর্ষে <a href="/university/${esc(u.parentId)}" class="underline font-bold">${esc(u.parentNameBn)} (${esc(u.parentShort)})</a>-এর অধীনে ভর্তি পরীক্ষা নেবে। কেন্দ্রীয় আবেদন পোর্টাল: <a href="${esc(u.applyUrl)}" target="_blank" rel="noopener noreferrer" class="underline font-bold">${esc(u.applyUrl)}</a>
       </div>`
    : '';

  const pageHtml = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="keywords" content="${esc(keywords)}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Admission Helpline" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:image" content="${ORIGIN}/assets/og-banner.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${ORIGIN}/assets/og-banner.png" />
  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            paper: '#FAF9F6', ink: '#18181B', muted: '#52525B', line: '#E6E4DD',
            brand: { 50: '#EEF7F4', 100: '#D4EDE5', 600: '#0F5E4B', 700: '#0B493A' }
          },
          fontFamily: { sans: ['"Hind Siliguri"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] }
        }
      }
    };
  </script>
</head>
<body class="bg-paper text-ink antialiased min-h-screen flex flex-col">
  <header class="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-line">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <a href="/" class="flex items-center gap-2.5">
        <span class="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center font-extrabold text-sm">AH</span>
        <div>
          <span class="font-bold text-ink text-base leading-none block">Admission Helpline</span>
          <span class="text-[11px] text-muted">ভর্তি বিজ্ঞপ্তি, সময়সীমা ও শিক্ষার্থী তথ্যকেন্দ্র</span>
        </div>
      </a>
      <nav class="flex items-center gap-2 text-xs font-semibold">
        <a href="/" class="px-3 py-1.5 rounded-lg bg-brand-600 text-white hover:bg-brand-700">সব বিজ্ঞপ্তি দেখুন</a>
        <a href="/?tab=my-profile" class="px-3 py-1.5 rounded-lg border border-line bg-paper text-ink hover:bg-stone-100 hidden sm:inline-block">My Profile &amp; Photo Resizer</a>
        <a href="/?tab=my-calendar" class="px-3 py-1.5 rounded-lg border border-line bg-paper text-ink hover:bg-stone-100 hidden md:inline-block">My Calendar</a>
      </nav>
    </div>
  </header>

  <main class="max-w-5xl mx-auto w-full px-4 sm:px-6 py-7 space-y-6 flex-1">
    <nav aria-label="Breadcrumb" class="text-xs text-muted flex flex-wrap items-center gap-1.5">
      <a href="/" class="hover:text-brand-700 underline">Admission Helpline</a>
      <span>/</span>
      <span>${esc(u.category)}</span>
      <span>/</span>
      <span class="font-semibold text-ink">${esc(u.short)}</span>
    </nav>

    <article class="bg-white border border-line rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div class="flex items-center gap-4">
          ${u.logoPath
            ? `<span class="w-16 h-16 rounded-2xl bg-white border border-line p-1.5 flex items-center justify-center shrink-0"><img src="${esc(u.logoPath)}" alt="${esc(u.short)} Logo" class="w-full h-full object-contain" /></span>`
            : `<span class="w-16 h-16 rounded-2xl bg-brand-50 text-brand-700 border border-brand-100 flex items-center justify-center font-extrabold text-sm text-center px-1 shrink-0">${esc(u.short)}</span>`
          }
          <div class="space-y-1">
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-100 text-xs font-semibold">${esc(u.category)}</span>
            <h1 class="text-xl sm:text-2xl font-extrabold text-ink leading-snug">${esc(u.nameBn)} — Admission Circular 2026–27</h1>
            <p class="text-sm text-muted font-medium">${esc(u.nameEn)} (${esc(u.short)})</p>
          </div>
        </div>
        <span class="self-start sm:self-center shrink-0 px-3 py-1 rounded-full text-xs font-bold border ${st.tone}">${esc(st.labelBn)}</span>
      </div>

      ${parentNoticeHtml}

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs sm:text-sm">
        <div class="bg-paper border border-line rounded-xl p-3.5">
          <div class="text-muted text-xs">আবেদন শুরু (Starts)</div>
          <div class="font-bold text-ink mt-1">${esc(startLabel)}</div>
        </div>
        <div class="bg-paper border border-line rounded-xl p-3.5">
          <div class="text-muted text-xs">শেষ তারিখ (Deadline)</div>
          <div class="font-bold text-rose-700 mt-1">${esc(endLabel)}</div>
        </div>
        <div class="bg-paper border border-line rounded-xl p-3.5">
          <div class="text-muted text-xs">সম্ভাব্য পরীক্ষা (Exam)</div>
          <div class="font-bold text-ink mt-1">${esc(u.examDateBn)}</div>
        </div>
        <div class="bg-paper border border-line rounded-xl p-3.5">
          <div class="text-muted text-xs">আবেদন ফি (Fee)</div>
          <div class="font-bold text-ink mt-1">${esc(u.feeBn)}</div>
        </div>
      </div>

      <div class="space-y-4 text-sm">
        <section class="bg-paper border border-line rounded-xl p-4 space-y-1">
          <h2 class="text-xs font-bold uppercase tracking-wide text-muted">ইউনিট / বিভাগ ও প্রোগ্রাম (Units &amp; Programs)</h2>
          <p class="font-semibold text-ink">${esc(u.unitsBn)}</p>
          <p class="text-xs text-muted">${esc(u.unitsEn)} | Exam Schedule: ${esc(u.examDateEn)}</p>
        </section>

        <section class="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 space-y-1.5">
          <h2 class="text-xs font-bold uppercase tracking-wide text-emerald-800">ন্যূনতম যোগ্যতা ও নির্দেশিকা (Eligibility &amp; Summary)</h2>
          <p class="text-ink leading-relaxed">${esc(u.eligibilityBn)}</p>
          <p class="text-xs text-muted leading-relaxed pt-1 border-t border-emerald-200/70">${esc(u.eligibilityEn)}</p>
        </section>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <section class="${adm.live ? 'bg-indigo-50 border-indigo-300' : 'bg-paper border-line'} border rounded-xl p-4 flex flex-col justify-between gap-2.5">
            <div class="space-y-1">
              <div class="flex items-center justify-between gap-2">
                <h2 class="text-xs font-bold uppercase tracking-wide text-indigo-900">🎫 প্রবেশপত্র ডাউনলোড (Admit Card)</h2>
                ${adm.live ? '<span class="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">LIVE NOW</span>' : ''}
              </div>
              <p class="text-xs font-semibold text-ink">${esc(adm.noteBn)}</p>
              <p class="text-[11px] text-muted">${esc(adm.noteEn)}</p>
            </div>
            <a href="${esc(adm.url)}" target="_blank" rel="noopener noreferrer" class="w-full py-2 px-3 rounded-lg text-center text-xs font-bold ${adm.live ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm' : 'bg-white border border-indigo-200 text-indigo-800 hover:bg-indigo-50'}">প্রবেশপত্র ডাউনলোড করুন ↗</a>
          </section>

          <section class="${u.resultPublished ? 'bg-emerald-50 border-emerald-300' : 'bg-paper border-line'} border rounded-xl p-4 flex flex-col justify-between gap-2.5">
            <div class="space-y-1">
              <div class="flex items-center justify-between gap-2">
                <h2 class="text-xs font-bold uppercase tracking-wide ${u.resultPublished ? 'text-emerald-900' : 'text-ink'}">🏆 ভর্তি পরীক্ষার ফলাফল (Result)</h2>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${u.resultPublished ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-stone-700'}">${u.resultPublished ? 'Published ✓' : 'Pending'}</span>
              </div>
              <p class="text-xs font-semibold text-ink">${esc(u.resultDateBn)}</p>
              <p class="text-[11px] text-muted">${esc(u.resultDateEn)}</p>
            </div>
            <a href="${esc(u.resultUrl)}" target="_blank" rel="noopener noreferrer" class="w-full py-2 px-3 rounded-lg text-center text-xs font-bold ${u.resultPublished ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm' : 'bg-white border border-line text-ink hover:bg-stone-50'}">${u.resultPublished ? 'প্রকাশিত ফলাফল দেখুন ✓ ↗' : 'ফলাফল পোর্টাল চেক করুন ↗'}</a>
          </section>
        </div>

        ${clusterMembersHtml}
      </div>

      <div class="flex flex-wrap gap-3 pt-3 border-t border-line">
        <a href="${esc(u.applyUrl || u.officialUrl)}" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-sm">অফিশিয়াল আবেদন পোর্টাল ↗</a>
        <a href="${esc(u.officialUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl border border-line bg-paper hover:bg-stone-100 text-sm font-semibold text-ink">বিশ্ববিদ্যালয় ওয়েবসাইট ↗</a>
        <a href="/?uni=${esc(u.parentId)}" class="px-4 py-2.5 rounded-xl border border-brand-600 text-brand-700 bg-brand-50 hover:bg-brand-100 text-sm font-bold">ক্যালেন্ডার ও Applied ট্র্যাকারে সেভ করুন →</a>
        <a href="/?tab=my-profile" class="px-4 py-2.5 rounded-xl border border-line bg-white hover:bg-stone-50 text-sm font-semibold text-ink">৩০০×৩০০ ছবি ও স্বাক্ষর রিসাইজ করুন</a>
      </div>
    </article>

    <section class="bg-white border border-line rounded-2xl p-6 shadow-sm space-y-3">
      <h2 class="text-base font-bold text-ink">${esc(u.short)} Admission 2026–27 FAQ (সাধারণ প্রশ্নোত্তর)</h2>
      <div class="space-y-2 text-xs sm:text-sm">
        <details class="rounded-xl bg-paper border border-line p-3.5" open>
          <summary class="font-bold text-ink cursor-pointer">What is the ${esc(u.short)} (${esc(u.nameEn)}) 2026–27 admission application deadline?</summary>
          <p class="text-muted mt-1.5">Applications run ${esc(startLabel)} to ${esc(endLabel)} (${esc(st.labelEn)}). Official portal: ${esc(u.applyUrl || u.officialUrl)}.</p>
        </details>
        <details class="rounded-xl bg-paper border border-line p-3.5">
          <summary class="font-bold text-ink cursor-pointer">When is the ${esc(u.short)} admission test and what is the fee?</summary>
          <p class="text-muted mt-1.5">Exam date: ${esc(u.examDateEn)}. Fee: ${esc(u.feeEn)}.</p>
        </details>
        <details class="rounded-xl bg-paper border border-line p-3.5">
          <summary class="font-bold text-ink cursor-pointer">How do I prepare 300×300 photo &amp; 300×80 signature for ${esc(u.short)}?</summary>
          <p class="text-muted mt-1.5">Use Admission Helpline's free <a href="/?tab=my-profile" class="underline font-bold text-brand-700">Image Editor Studio</a> to crop, set 300×300 / 300×80 px, and compress to the required KB limit.</p>
        </details>
      </div>
    </section>

    <section class="bg-white border border-line rounded-2xl p-6 shadow-sm space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-sm font-bold text-ink">অন্যান্য বিশ্ববিদ্যালয় ও গুচ্ছের ভর্তি বিজ্ঞপ্তি (All Admission Circulars)</h2>
        <a href="/" class="text-xs font-bold text-brand-700 underline">সব ৩০+ বিজ্ঞপ্তি দেখুন →</a>
      </div>
      <div class="flex flex-wrap gap-2">
        ${relatedQuickLinks}
      </div>
    </section>
  </main>

  <footer class="border-t border-line bg-white py-5 text-center text-xs text-muted">
    <div class="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
      <span>© ২০২৬ Admission Helpline • <a href="/" class="underline text-ink">admissionhelpline.vercel.app</a></span>
      <span>সহায়তা: <a href="mailto:intisarmahamudjim@gmail.com" class="underline text-ink">intisarmahamudjim@gmail.com</a></span>
    </div>
  </footer>
</body>
</html>
`;

  const dir = path.join(UNI_DIR, u.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), pageHtml, 'utf8');
  prioritySitemapList.push({
    loc: canonicalUrl,
    freq: st.status === 'ongoing' ? 'daily' : 'weekly',
    priority: u.isConstituent ? '0.85' : '0.92'
  });
}

// Generate expanded clean sitemap.xml covering all 59 canonical URLs
const today = '2026-12-15';
const sitemapUrls = [
  { loc: `${ORIGIN}/`, freq: 'daily', priority: '1.0' },
  { loc: `${ORIGIN}/?tab=circulars`, freq: 'daily', priority: '0.95' },
  ...prioritySitemapList,
  { loc: `${ORIGIN}/?tab=my-profile`, freq: 'weekly', priority: '0.85' },
  { loc: `${ORIGIN}/?tab=my-calendar`, freq: 'weekly', priority: '0.85' },
  { loc: `${ORIGIN}/?tab=transparency`, freq: 'monthly', priority: '0.75' },
  { loc: `${ORIGIN}/?tab=donate`, freq: 'monthly', priority: '0.70' }
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(SITEMAP_PATH, sitemapXml, 'utf8');

console.log(`GENERATED_PAGES=${ALL_PAGES.length} (${DEFAULT_UNIVERSITIES.length} primary + ${CLUSTER_CONSTITUENTS.length} cluster constituents)`);
console.log(`GENERATED_SITEMAP_URLS=${sitemapUrls.length}`);
