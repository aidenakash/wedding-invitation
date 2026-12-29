export const DATE = "2027-02-12T10:00:00+05:30";
export const MAP_URL = "https://maps.app.goo.gl/zjBMGPuGfzWNJ8K39";

export const content = {
    ta: {
        praise: "கர்த்தருக்கு ஸ்தோத்திரம்",
        verse: "கர்த்தர் சகலத்தையும் அதினதின் காலத்திலே நேர்த்தியாகச் செய்திருக்கிறார். (பிரசங்கி 3:11)",
        title: "பரிசுத்த மெய் விவாக அழைப்பிதழ்",
        groom: "க. ஆகாஷ்", groomDeg: "பி.எஸ்சி (கணினி அறிவியல்)., எம்.சி.ஏ.,",
        groomParents: "திரு. வீ. கணேசன் – திருமதி. ஆ. லீனா அவர்களின் அன்பு புதல்வன், நாகமலைபுதுக்கோட்டை, மதுரை",
        bride: "மா. புஷ்பலதா", brideDeg: "பி.காம் (கணினிப் பயன்பாடு)., எம்.பி.ஏ.,",
        brideParents: "திரு. பா. மாணிக்கம் – திருமதி. மா. சுகந்தி அவர்களின் அன்பு புதல்வி, இராஜபாளையம், விருதுநகர்",
        date: "12.02.2027 வெள்ளிக்கிழமை",
        time: "காலை 10.00 மணிக்குமேல் 11.00 மணிக்குள்",
        reception: "வரவேற்பு மற்றும் விருந்து: 11.30 மணி முதல்",
        venue: "வி.பி. கோல்டன் மஹால்",
        address: "தேசிய நெடுஞ்சாலை நான்கு வழிச்சாலை, சர்வீஸ் ரோடு, நாகமலைபுதுக்கோட்டை, மதுரை",
        invite: "தாங்கள் தங்கள் சுற்றமும் நட்பும் சூழ வருகைதந்து மணமக்களை வாழ்த்தி, ஆசீர்வதிக்கும்படி அன்புடன் அழைக்கிறோம்.",
        welcome: "தங்கள் நல்வரவை விரும்பும்",
        family: ["ஜி.எல். டெய்லர் & பிரதர்ஸ், சிஸ்டர்ஸ்", "தாமஸ் – கெத்ஸி குடும்பத்தினர்கள்", "சுற்றமும் – நட்பும்"],
        open: "அழைப்பிதழைத் திறக்க", map: "இடத்தைப் பார்க்க",
        units: ["நாள்", "மணி", "நிமிடம்", "வினாடி"],
    },
    en: {
        praise: "Praise the Lord",
        verse: "God hath made everything beautiful in his time. (Ecclesiastes 3:11)",
        title: "Holy Matrimony Invitation",
        groom: "G. Akash", groomDeg: "B.Sc (CS)., MCA.,",
        groomParents: "Beloved son of Mr. V. Ganesan & Mrs. A. Leena, Nagamalaipudukkottai, Madurai",
        bride: "M. Pushpalatha", brideDeg: "B.Com (CA)., MBA.,",
        brideParents: "Beloved daughter of Mr. P. Manickam & Mrs. M. Suganthi, Rajapalayam, Virudhunagar",
        date: "Friday, 12th February 2027",
        time: "10.00 a.m. to 11.00 a.m.",
        reception: "Reception & lunch from 11.30 a.m. onwards",
        venue: "V.P. Golden Mahal",
        address: "NH 4 Way, Service Road, Nagamalaipudukkottai, Madurai",
        invite: "We cordially request the pleasure of your esteemed presence with family and friends on this auspicious occasion.",
        welcome: "With best compliments from",
        family: ["GL Tailors, Brothers & Sisters", "Thomas – Getzi Family", "Friends & Relatives"],
        open: "Open invitation", map: "View location",
        units: ["Days", "Hours", "Mins", "Secs"],
    },
};
export type Lang = keyof typeof content;