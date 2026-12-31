export const DATE = "2027-02-12T10:00:00+05:30";
export const MAP_URL =
    "https://www.google.com/maps/dir/?api=1&destination=V.P.+Golden+Mahal,+Madurai&destination_place_id=ChIJV7oDeRTPADsR6ULqxwgHA_s";

export const content = {
    ta: {
        praise: "கர்த்தருக்கு ஸ்தோத்திரம்",
        verse: "கர்த்தர் சகலத்தையும் அதினதின் காலத்திலே நேர்த்தியாகச் செய்திருக்கிறார். (பிரசங்கி 3:11)",
        title: "பரிசுத்த மெய் விவாக அழைப்பிதழ்",
        groom: "க. ஆகாஷ்",
        groomDeg: "B.Sc (CS)., MCA.,",
        groomParents: "திரு. வீ. கணேசன் –\nதிருமதி. ஆ. லீனா\nஅவர்களின் அன்பு புதல்வன்\nநாகமலைபுதுக்கோட்டை, மதுரை",
        bride: "மா. புஷ்பலதா",
        brideDeg: "B.Com (CA)., MBA.,",
        brideParents: "திரு. பா. மாணிக்கம் –\nதிருமதி. மா. சுகந்தி\nஅவர்களின் அன்பு புதல்வி\nஇராஜபாளையம், விருதுநகர்",
        date: "12.02.2027 வெள்ளிக்கிழமை",
        time: "காலை 10.00 மணிக்குமேல் 11.00 மணிக்குள்",
        reception: "வரவேற்பு மற்றும் விருந்து: 11.30 மணி முதல்",
        venue: "வி.பி. கோல்டன் மஹால்",
        address: "தேசிய நெடுஞ்சாலை நான்கு வழிச்சாலை, சர்வீஸ் ரோடு, நாகமலைபுதுக்கோட்டை, மதுரை",
        invite: "தாங்கள் தங்கள் சுற்றமும் நட்பும் சூழ வருகைதந்து மணமக்களை வாழ்த்தி, ஆசீர்வதிக்கும்படி அன்புடன் அழைக்கிறோம்.",
        welcome: "அன்புடன் உங்களை எதிர்பார்க்கிறோம்",
        family: ["இரு மனங்கள் இணையும் இனிய நாளில்", "உங்கள் வருகையே எங்களுக்கு மகிழ்ச்சி", "உங்கள் ஆசீர்வாதமே எங்களுக்குப் பொக்கிஷம்"],
        open: "அழைப்பிதழைத் திறக்க",
        map: "இடத்தைப் பார்க்க",
        units: ["நாள்", "மணி", "நிமிடம்", "வினாடி"],
    },
    en: {
        praise: "Praise the Lord",
        verse: "God hath made everything beautiful in his time. (Ecclesiastes 3:11)",
        title: "Holy Matrimony Invitation",
        groom: "G. Akash",
        groomDeg: "B.Sc (CS)., MCA.,",
        groomParents: "Beloved son of\nMr. V. Ganesan &\nMrs. A. Leena\nNagamalaipudukkottai, Madurai",
        bride: "M. Pushpalatha",
        brideDeg: "B.Com (CA)., MBA.,",
        brideParents: "Beloved daughter of\nMr. P. Manickam &\nMrs. M. Suganthi\nRajapalayam, Virudhunagar",
        date: "Friday, 12th February 2027",
        time: "10.00 a.m. to 11.00 a.m.",
        reception: "Reception & lunch from 11.30 a.m. onwards",
        venue: "V.P. Golden Mahal",
        address: "NH 4 Way, Service Road, Nagamalaipudukkottai, Madurai",
        invite: "We cordially request the pleasure of your esteemed presence with family and friends on this auspicious occasion.",
        welcome: "Waiting for you with love",
        family: ["On the day two hearts become one,", "your presence will be our joy", "and your blessings our treasure."],
        open: "Open invitation",
        map: "View location",
        units: ["Days", "Hours", "Mins", "Secs"],
    },
};

export type Lang = keyof typeof content;