const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// YAHAN APNE SCHOOL KI ASLI DETAILS LIKHEIN
const SCHOOL_INFO = {
  name: 'Hamara School',
  classes: 'Pre-Primary se Class 10 tak classes parhai jati hain.',
  timings: 'School subah 8 baje se dopahar 1:30 baje tak khula rehta hai.',
  teachers:
    'Hamare paas qabil aur tajurbakar teachers hain. English, Science, Maths aur Languages ke alag alag specialized teachers mojood hain.',
  services:
    'Hamari services mein qualified teachers, regular tests, computer lab, library, aur parents se rabta shaamil hain.',
  studies:
    'Parhai ka nizam behtareen jaari hai. Rozana classwork, haftawar test, aur har bachay ki progress par khaas tawajjo di jati hai.'
};

app.post('/voice', (req, res) => {
  console.log('Incoming Call from:', req.body.From);

  const xmlResponse = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Gather input="dtmf speech" numDigits="1" action="/handle-choice" method="POST" timeout="6">
    <Say voice="Polly.Aditi" language="hi-IN">
      Assalam-o-Alaikum! ${SCHOOL_INFO.name} mein khushamdeed.
      Teachers ki maloomat ke liye 1 dabayein.
      Classes aur timings ke liye 2 dabayein.
      Services aur parhai ke nizam ke liye 3 dabayein.
      Ya apna sawal bol kar batayein.
    </Say>
  </Gather>
  <Say voice="Polly.Aditi" language="hi-IN">
    Humein koi jawab nahi mila. Dobara call karein ya options chunein.
  </Say>
  <Redirect method="POST">/voice</Redirect>
</Response>`;

  res.type('text/xml');
  res.send(xmlResponse);
});

app.post('/handle-choice', (req, res) => {
  const digit = (req.body.Digits || '').trim();
  const speech = (req.body.SpeechResult || '').toLowerCase();

  let replyText = '';

  if (digit === '1' || speech.includes('teacher') || speech.includes('ustad') || speech.includes('parhata')) {
    replyText = `${SCHOOL_INFO.teachers} ${SCHOOL_INFO.studies}`;
  } else if (
    digit === '2' ||
    speech.includes('class') ||
    speech.includes('time') ||
    speech.includes('timing') ||
    speech.includes('waqt')
  ) {
    replyText = `${SCHOOL_INFO.classes} ${SCHOOL_INFO.timings}`;
  } else if (
    digit === '3' ||
    speech.includes('service') ||
    speech.includes('parhai') ||
    speech.includes('study') ||
    speech.includes('school')
  ) {
    replyText = `${SCHOOL_INFO.services} ${SCHOOL_INFO.studies}`;
  } else if (speech.length > 0) {
    replyText = `${SCHOOL_INFO.classes} ${SCHOOL_INFO.timings} ${SCHOOL_INFO.teachers} ${SCHOOL_INFO.services} ${SCHOOL_INFO.studies}`;
  } else {
    replyText = 'Maaf kijiye, main aapki baat samajh nahi paya.';
  }

  const xmlResponse = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Gather input="dtmf speech" numDigits="1" action="/handle-choice" method="POST" timeout="5">
    <Say voice="Polly.Aditi" language="hi-IN">
      ${replyText} Agar koi aur maloomat chahiye to 1, 2 ya 3 dabayein, warna call kaat dein. Shukriya!
    </Say>
  </Gather>
  <Say voice="Polly.Aditi" language="hi-IN">Shukriya! Allah Hafiz.</Say>
  <Hangup />
</Response>`;

  res.type('text/xml');
  res.send(xmlResponse);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`School Call Server running on port ${PORT}`);
});
