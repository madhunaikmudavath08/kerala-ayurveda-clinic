"use strict";
const B=(en,te)=>({en,te});
const T=(name,te,cat,price,xy,desc,descTe,detail,detailTe,care,careTe)=>({name:B(name,te),cat,price,xy,desc:B(desc,descTe),detail:B(detail,detailTe),care:B(care,careTe)});
const treatments=[
T("Abhyangam with Swedana","అభ్యంగం & స్వేదనం","wellness",1499,[0,13],"Traditional oil massage followed by supervised warmth.","సంప్రదాయ తైల మర్దన తర్వాత వైద్య పర్యవేక్షణలో స్వేదనం.","An oil massage and warm therapy traditionally used for relaxation and muscle comfort. It is not a substitute for medical evaluation of persistent pain.","విశ్రాంతి, కండరాల సౌకర్యం కోసం ఉపయోగించే సంప్రదాయ తైల మర్దన, స్వేదనం. దీర్ఘకాల నొప్పికి వైద్య పరీక్షకు ప్రత్యామ్నాయం కాదు.","Tell the doctor about skin infections, allergies, pregnancy, heat sensitivity or fever. Stop if dizzy or uncomfortable; drink fluids as advised and rest afterward.","చర్మ ఇన్ఫెక్షన్, అలర్జీలు, గర్భధారణ, వేడి పడకపోవడం లేదా జ్వరం గురించి చెప్పండి. తల తిరిగితే ఆపండి; తర్వాత విశ్రాంతి తీసుకోండి, సూచించినంత ద్రవాలు తాగండి."),
T("Kati Basti","కటి వస్తి","pain",900,[25,13],"Localized warm-oil therapy for the lower back.","నడుము భాగంలో గోరువెచ్చని తైల చికిత్స.","Traditionally performed over the lower back as a comfort-oriented therapy. Back pain can have many causes; evaluation is essential.","నడుము భాగానికి సౌకర్యం కోసం చేసే సంప్రదాయ చికిత్స. నడుము నొప్పికి అనేక కారణాలు ఉండవచ్చు; పరీక్ష అవసరం.","Avoid heat over damaged skin or areas with reduced sensation. New leg weakness or bladder/bowel problems need urgent medical care.","గాయాలపై లేదా స్పర్శ తగ్గిన ప్రాంతాల్లో వేడి వద్దు. కాళ్ల బలహీనత లేదా మూత్ర/మల నియంత్రణ సమస్యలు వస్తే తక్షణ వైద్యం అవసరం."),
T("Greeva Basti","గ్రీవ వస్తి","pain",900,[50,13],"Localized oil therapy around the neck.","మెడ భాగంలో తైల చికిత్స.","A traditional external oil therapy applied around the neck. The doctor will assess whether it suits your symptoms.","మెడ చుట్టూ చేసే సంప్రదాయ బాహ్య తైల చికిత్స. మీ లక్షణాలకు ఇది తగినదో వైద్యులు నిర్ణయిస్తారు.","Tell your doctor about recent injury, numbness or weakness. Avoid forceful neck manipulation.","ఇటీవలి గాయం, తిమ్మిరి లేదా బలహీనత ఉంటే తెలియజేయండి. మెడను బలవంతంగా తిప్పడం వద్దు."),
T("Janu Basti","జాను వస్తి","pain",1000,[75,13],"Traditional external oil care around the knee.","మోకాలి చుట్టూ సంప్రదాయ తైల సంరక్షణ.","A local oil-based approach for knee comfort. Persistent joint pain or swelling needs assessment to establish the cause.","మోకాలి సౌకర్యం కోసం స్థానిక తైల చికిత్స. దీర్ఘకాల కీళ్ల నొప్పి, వాపుకు కారణాన్ని కనుగొనే పరీక్ష అవసరం.","Tell the doctor if a joint is hot, red, swollen or recently injured. Avoid extra strain until evaluated.","కీలు వేడిగా, ఎర్రగా, వాపుగా ఉంటే లేదా గాయం అయితే చెప్పండి. పరీక్ష వరకు అధిక ఒత్తిడి వద్దు."),
T("Shirodhara","శిరోధార","wellness",1000,[100,13],"A traditional continuous flow of oil over the forehead.","నుదుటిపై నిరంతర తైల ధారతో చేసే సంప్రదాయ చికిత్స.","Often used in Ayurveda for relaxation and wellbeing. Benefits for particular medical conditions are not established.","ఆయుర్వేదంలో విశ్రాంతి, శ్రేయస్సు కోసం ఉపయోగిస్తారు. ప్రత్యేక వ్యాధుల్లో ప్రయోజనాలు నిర్ధారించబడలేదు.","Report irritation or dizziness; avoid driving if you feel drowsy, and rest until you feel well.","చికాకు లేదా తల తిరగడం ఉంటే చెప్పండి. మగతగా ఉంటే డ్రైవింగ్ చేయకండి, విశ్రాంతి తీసుకోండి."),
T("Netra Tarpana","నేత్ర తర్పణం","special",600,[0,42],"Traditional eye-area care, only after appropriate medical assessment.","వైద్య పరీక్ష తర్వాత మాత్రమే చేసే సంప్రదాయ కంటి సంరక్షణ.","An Ayurvedic eye-area procedure. It is not a proven treatment for vision loss or eye disease. An eye specialist should assess eye symptoms first.","సంప్రదాయ నేత్ర చికిత్స. చూపు తగ్గడం లేదా కంటి వ్యాధులకు నిరూపిత చికిత్స కాదు. లక్షణాలను నేత్ర వైద్యులు ముందుగా పరిశీలించాలి.","Never place oils or non-sterile products in the eyes at home. Seek urgent eye care for pain, redness or altered vision.","ఇంట్లో నూనెలు లేదా స్టెరైల్ కాని పదార్థాలను కళ్లలో వేయకండి. నొప్పి, ఎర్రదనం లేదా చూపు మారితే వెంటనే నేత్ర వైద్యం పొందండి."),
T("Nasyam","నస్యం","special",600,[25,42],"Traditional nasal therapy under medical guidance.","వైద్య పర్యవేక్షణలో సంప్రదాయ నాసికా చికిత్స.","A traditional practice involving nasal preparations. Discuss the product, risks and possible alternatives before treatment.","నాసికా తయారీలను ఉపయోగించే సంప్రదాయ పద్ధతి. చికిత్సకు ముందు పదార్థం, ప్రమాదాలు, ప్రత్యామ్నాయాల గురించి చర్చించండి.","Do not self-administer nasal oils or herbal preparations. Report breathing problems, irritation or coughing immediately.","మీ అంతట మీరు నాసికా తైలాలు లేదా మూలికా పదార్థాలు వాడకండి. శ్వాస ఇబ్బంది, చికాకు లేదా దగ్గు వస్తే వెంటనే చెప్పండి."),
T("Shiro Abhyangam","శిరో అభ్యంగం","wellness",500,[50,42],"Traditional scalp and head massage.","సంప్రదాయ తల మర్దన.","An external massage of the head and scalp for relaxation and comfort.","విశ్రాంతి, సౌకర్యం కోసం చేసే బాహ్య తల మర్దన.","Mention scalp wounds, headaches or allergies; avoid irritating products and intense pressure.","తలపై గాయాలు, తలనొప్పి లేదా అలర్జీలు ఉంటే చెప్పండి; చికాకు కలిగించే పదార్థాలు, అధిక ఒత్తిడి వద్దు."),
T("Pada Abhyangam","పాద అభ్యంగం","wellness",500,[75,42],"A gentle traditional foot massage.","సంప్రదాయ పాద మర్దన.","External foot massage traditionally offered for relaxation.","విశ్రాంతి కోసం చేసే సంప్రదాయ బాహ్య పాద మర్దన.","Tell your doctor about diabetes, wounds, reduced sensation, unexplained swelling or circulation problems.","మధుమేహం, గాయాలు, స్పర్శ తగ్గడం, కారణం తెలియని వాపు లేదా రక్త ప్రసరణ సమస్యలు ఉంటే చెప్పండి."),
T("Pottali Massage","పొట్లి మర్దన","pain",1000,[100,42],"Massage using warmed herbal bundles.","వెచ్చని మూలికల పొట్లాలతో మర్దన.","A traditional massage involving heated herbal compresses, with temperature and pressure assessed by the practitioner.","వైద్య పర్యవేక్షణలో తగిన వేడి, ఒత్తిడితో మూలికల పొట్లాలు ఉపయోగించే సంప్రదాయ మర్దన.","Avoid application to damaged skin. Report burning, discomfort or allergy immediately.","గాయాలపై చేయకూడదు. మంట, అసౌకర్యం లేదా అలర్జీ ఉంటే వెంటనే చెప్పండి."),
T("Udvartana","ఉద్వర్తనం","wellness",1500,null,"External massage with herbal powders.","మూలికా చూర్ణాలతో బాహ్య మర్దన.","A traditional powder-based massage. It is not a proven method for weight loss or detoxification.","చూర్ణాలతో చేసే సంప్రదాయ మర్దన. బరువు తగ్గడానికి లేదా డిటాక్స్‌కు నిరూపిత పద్ధతి కాదు.","Tell your doctor about skin sensitivity and allergies. Stop if irritation occurs.","చర్మ సున్నితత్వం, అలర్జీలు ఉంటే చెప్పండి. చికాకు వస్తే ఆపండి."),
T("Panchakarma","పంచకర్మ","special",null,null,"Doctor-led assessment of classical Ayurvedic therapies.","సంప్రదాయ ఆయుర్వేద చికిత్సల కోసం వైద్యపరమైన పరిశీలన.","A group of Ayurvedic procedures that may include Vamana, Virechana and Basti. Some involve induced vomiting, purging or enemas and may cause dehydration or other complications.","వమనం, విరేచనం, వస్తి వంటి ఆయుర్వేద పద్ధతుల సమూహం. కొన్ని చికిత్సల్లో వాంతులు, విరేచనాలు, ఎనిమాలు ఉండవచ్చు; నిర్జలీకరణ లేదా ఇతర సమస్యలు కలగవచ్చు.","Never attempt these procedures at home. Ask about evidence, safety, alternatives and individual suitability first. Follow the clinician’s specific follow-up plan.","ఇంట్లో ఈ చికిత్సలు చేయవద్దు. ముందుగా ఆధారాలు, భద్రత, ప్రత్యామ్నాయాలు, మీకు తగినదా అని అడగండి. వైద్యుల ప్రత్యేక సూచనలు పాటించండి."),
T("Cupping & Bloodletting","కప్పింగ్ & రక్తమోక్షణం","special",null,null,"Consultation for traditional procedural therapies.","సంప్రదాయ ప్రక్రియా చికిత్సల కోసం సంప్రదింపులు.","Cupping, bloodletting and leech-based therapies carry risks including bruising, bleeding and infection. Agni Karma also carries burn risk. Discuss these with your clinician before considering them.","కప్పింగ్, రక్తమోక్షణం, జలగ చికిత్సలలో గాయాలు, రక్తస్రావం, ఇన్ఫెక్షన్ వంటి ప్రమాదాలు ఉన్నాయి. అగ్నికర్మలో కాలిన గాయాల ప్రమాదమూ ఉంది.","Never self-perform. Report blood thinners, bleeding disorders, diabetes or infection. Seek care if bleeding, worsening pain or fever occurs.","మీ అంతట మీరు చేయవద్దు. రక్తం పలుచబరిచే మందులు, రక్తస్రావ సమస్యలు, మధుమేహం లేదా ఇన్ఫెక్షన్ ఉంటే చెప్పండి. రక్తస్రావం, పెరిగే నొప్పి లేదా జ్వరం ఉంటే వైద్యం పొందండి."),
T("Physiotherapy & Rehabilitation","ఫిజియోథెరపీ & పునరావాసం","pain",null,null,"Assessment for movement, function and rehabilitation.","కదలిక, శరీర పనితీరు మరియు పునరావాసం కోసం పరీక్ష.","Consultation for an appropriate rehabilitation plan, including neuro rehabilitation and pain management when indicated.","అవసరమైతే న్యూరో పునరావాసం, నొప్పి నిర్వహణతో సహా తగిన పునరావాస ప్రణాళిక కోసం సంప్రదింపులు.","Bring medical records, follow prescribed exercises only, and report worsening pain or new weakness.","వైద్య రిపోర్టులు తీసుకురండి. సూచించిన వ్యాయామాలు మాత్రమే చేయండి. నొప్పి లేదా బలహీనత పెరిగితే చెప్పండి."),
T("Skin, Hair & Wound Care","చర్మం, జుట్టు & గాయాల సంరక్షణ","special",null,null,"Consultation for skin, hair, wounds, ulcers and swelling.","చర్మం, జుట్టు, గాయాలు, పుండ్లు, వాపు కోసం వైద్య సంప్రదింపులు.","Evaluation of skin and hair concerns, wounds, ulcers, varicose veins and swelling. Treatment depends on the cause; specialist referral may be necessary.","చర్మం, జుట్టు సమస్యలు, గాయాలు, పుండ్లు, వెరికోస్ వెయిన్స్, వాపు పరిశీలన. కారణాన్ని బట్టి చికిత్స; నిపుణుల వైద్యం అవసరం కావచ్చు.","Do not apply unprescribed herbal products to open wounds. Fever, spreading redness, severe pain or sudden swelling needs prompt care.","తెరిచిన గాయాలపై సూచించని మూలికా పదార్థాలు వేయకండి. జ్వరం, వ్యాపించే ఎర్రదనం, తీవ్రమైన నొప్పి లేదా ఆకస్మిక వాపుకు వెంటనే వైద్యం పొందండి."),
T("Yoga & Lifestyle Counseling","యోగ & జీవనశైలి సూచనలు","wellness",null,null,"Guidance on daily routines, stress and wellness.","రోజువారీ అలవాట్లు, ఒత్తిడి, శ్రేయస్సుపై సూచనలు.","Discuss a sustainable routine, gentle movement and sleep habits that fit your health status.","మీ ఆరోగ్యానికి తగిన విధంగా రోజువారీ అలవాట్లు, సున్నితమైన కదలికలు, నిద్ర అలవాట్లను చర్చించండి.","Avoid exercises that cause pain or dizziness. Do not replace prescribed medical or mental health care.","నొప్పి లేదా తల తిరగడం కలిగించే వ్యాయామాలు చేయకండి. సూచించిన వైద్య లేదా మానసిక ఆరోగ్య చికిత్సలను ఆపకండి.")
];
const special=[
{icon:"✚",title:B("Piles, fissure & fistula","పైల్స్, ఫిషర్ & ఫిస్టులా"),desc:B("Assessment and discussion of Kshara Sutra, a medicated-thread procedure for selected cases. Other medical or surgical treatment may be needed.","ఎంపిక చేసిన కేసుల్లో ఔషధ దారంతో చేసే క్షారసూత్ర చికిత్సపై పరీక్ష, చర్చ. ఇతర వైద్య లేదా శస్త్రచికిత్స అవసరం కావచ్చు."),detail:B("Rectal bleeding, pain and discharge can have several causes. A clinician should diagnose the condition and discuss conventional and Ayurvedic options, risks, expected healing and follow-up. Kshara Sutra is not guaranteed to provide permanent relief.","మలద్వార రక్తస్రావం, నొప్పి, స్రావానికి అనేక కారణాలు ఉండవచ్చు. వైద్యులు నిర్ధారణ చేసి సంప్రదాయ, ఆధునిక వైద్య ఎంపికలు, ప్రమాదాలు, గాయం మానడం, తదుపరి సంరక్షణను చర్చించాలి. శాశ్వత ఉపశమనానికి హామీ లేదు."),care:B("Follow wound-care instructions and return for scheduled checks. Eat fiber-rich foods as tolerated, drink fluids as advised and avoid straining. Seek prompt care for fever or worsening pain; heavy bleeding needs emergency care.","గాయ సంరక్షణ సూచనలు పాటించండి, తదుపరి పరీక్షలకు వెళ్లండి. తట్టుకోగల పీచు పదార్థాలు తినండి, సూచించినంత ద్రవాలు తాగండి, మలవిసర్జనలో ఒత్తిడి పెట్టకండి. జ్వరం, నొప్పి పెరిగితే వైద్యం పొందండి; అధిక రక్తస్రావం అత్యవసరం.")},
{icon:"❋",title:B("Children’s wellness & Swarnaprashana","పిల్లల సంరక్షణ & స్వర్ణప్రాశన"),desc:B("Consultation about a traditional Ayurvedic practice. Claims about immunity and cognition are not well established.","సంప్రదాయ ఆయుర్వేద పద్ధతి గురించి సంప్రదింపులు. రోగనిరోధక శక్తి, జ్ఞాపకశక్తి ప్రయోజనాలు నిర్ధారించబడలేదు."),detail:B("Swarnaprashana is a traditional practice involving formulations that may contain gold preparations, herbs, ghee and honey. Quality, safety and effectiveness are uncertain; some Ayurvedic products may contain harmful metal levels. Consult a pediatrician before any use.","స్వర్ణప్రాశన బంగారు తయారీలు, మూలికలు, నెయ్యి, తేనె ఉండగల సంప్రదాయ పద్ధతి. నాణ్యత, భద్రత, ప్రభావం అనిశ్చితం; కొన్ని ఆయుర్వేద ఉత్పత్తుల్లో హానికర లోహాలు ఉండవచ్చు. వాడే ముందు పిల్లల వైద్యులను సంప్రదించండి."),care:B("Never give honey to infants younger than 12 months. Do not give metal-containing or herbal products to children without a pediatrician’s guidance. Do not replace routine vaccinations, nutrition or medical care.","12 నెలల లోపు పిల్లలకు తేనె ఇవ్వకూడదు. పిల్లల వైద్యుల సూచన లేకుండా లోహాలు లేదా మూలికలు ఉన్న పదార్థాలు ఇవ్వకండి. టీకాలు, పోషకాహారం లేదా వైద్యంతో ప్రత్యామ్నాయం చేయకండి.")},
{icon:"✣",title:B("Spine, joints & neurological care","వెన్నెముక, కీళ్లు & నాడీ సంరక్షణ"),desc:B("Pain and movement concerns, rehabilitation and supportive therapy discussions following assessment.","పరీక్ష తర్వాత నొప్పి, కదలిక సమస్యలు, పునరావాసం మరియు సహాయక చికిత్సలపై చర్చ."),detail:B("Back, neck, joint and neurological symptoms require diagnosis. Supportive wellness techniques may be discussed alongside appropriate medical care. Some conditions need specialist care or surgery.","నడుము, మెడ, కీళ్లు, నాడీ సంబంధిత లక్షణాలకు నిర్ధారణ అవసరం. తగిన వైద్యంతో పాటు సహాయక చికిత్సలపై చర్చించవచ్చు. కొన్ని పరిస్థితులకు నిపుణుల వైద్యం లేదా శస్త్రచికిత్స అవసరం."),care:B("Bring imaging and current medicines if available. New weakness, saddle numbness or loss of bladder/bowel control requires immediate emergency evaluation.","ఉంటే స్కాన్ రిపోర్టులు, ప్రస్తుత మందులు తీసుకురండి. అకస్మాత్తుగా బలహీనత, జననేంద్రియాల ప్రాంతంలో తిమ్మిరి, మూత్ర/మల నియంత్రణ కోల్పోతే అత్యవసర పరీక్ష అవసరం.")}
];
const cats={all:B("All therapies","అన్ని చికిత్సలు"),pain:B("Pain & mobility","నొప్పి & కదలిక"),wellness:B("Massage & wellness","మర్దన & వెల్‌నెస్"),special:B("Specialised care","ప్రత్యేక సంరక్షణ")};
const guide=[
{title:B("Before treatment","చికిత్సకు ముందు"),good:[B("Share your health history, allergies, pregnancy status, medicines and recent procedures.","మీ ఆరోగ్య చరిత్ర, అలర్జీలు, గర్భధారణ, మందులు, ఇటీవలి చికిత్సలు తెలియజేయండి."),B("Bring prescriptions and relevant medical reports.","ప్రిస్క్రిప్షన్లు, సంబంధిత రిపోర్టులు తీసుకురండి."),B("Ask about benefits, risks, costs and alternatives before consenting.","అంగీకరించే ముందు ప్రయోజనాలు, ప్రమాదాలు, ఖర్చు, ప్రత్యామ్నాయాలు అడగండి."),B("Call ahead to confirm whether any preparation is needed.","ప్రత్యేక తయారీ అవసరమా అని ముందుగా ఫోన్ చేయండి.")],bad:[B("Do not discontinue prescribed medicines on your own.","మీ అంతట మీరు వైద్యులు సూచించిన మందులు ఆపకండి."),B("Avoid self-treatment with herbal preparations or home Panchakarma.","మూలికా పదార్థాలతో స్వీయ చికిత్స లేదా ఇంట్లో పంచకర్మ చేయకండి."),B("Do not fast unless your treating clinician specifically advises you.","వైద్యులు ప్రత్యేకంగా సూచిస్తే తప్ప ఉపవాసం ఉండకండి.")]},
{title:B("After treatment","చికిత్స తర్వాత"),good:[B("Rest as needed, stay hydrated according to your clinician’s advice and follow your personal aftercare plan.","అవసరమైనంత విశ్రాంతి, వైద్య సూచన మేరకు ద్రవాలు, వ్యక్తిగత సంరక్షణ ప్రణాళిక పాటించండి."),B("Keep any treated area clean and follow wound-care advice where applicable.","చికిత్స చేసిన ప్రాంతాన్ని శుభ్రంగా ఉంచండి; గాయ సంరక్షణ సూచనలు పాటించండి."),B("Attend follow-up visits and report unexpected symptoms.","తదుపరి పరీక్షలకు వెళ్లండి; ఊహించని లక్షణాలను నివేదించండి."),B("Seek medical help for fever, infection signs, severe pain or bleeding.","జ్వరం, ఇన్ఫెక్షన్ లక్షణాలు, తీవ్రమైన నొప్పి లేదా రక్తస్రావం ఉంటే వైద్యం పొందండి.")],bad:[B("Avoid strenuous activity while dizzy, weak or uncomfortable.","తల తిరగడం, బలహీనత లేదా అసౌకర్యం ఉంటే కఠిన శ్రమ వద్దు."),B("Do not use extra oils, herbs, laxatives or enemas without medical advice.","వైద్య సూచన లేకుండా అదనపు తైలాలు, మూలికలు, విరేచన మందులు లేదా ఎనిమాలు వాడకండి."),B("Do not ignore worsening symptoms or delay specialist care.","లక్షణాలు పెరుగుతుంటే నిర్లక్ష్యం చేయవద్దు; నిపుణుల వైద్యం ఆలస్యం చేయకండి.")]},
{title:B("Food & hydration","ఆహారం & ద్రవాలు"),good:[B("Eat regular balanced meals with vegetables, fruit, grains and protein such as dal, beans, eggs or other suitable foods.","కూరగాయలు, పండ్లు, ధాన్యాలు, పప్పులు, గుడ్లు లేదా తగిన ఇతర ప్రోటీన్ పదార్థాలతో సమతుల ఆహారం తినండి."),B("Choose familiar, easily tolerated foods if you feel unsettled.","అసౌకర్యం ఉంటే మీకు పడే సాధారణ ఆహారాన్ని ఎంచుకోండి."),B("For constipation or piles, add fiber gradually and drink fluids as directed unless you have a restriction.","మలబద్ధకం లేదా పైల్స్ ఉంటే పీచు పదార్థాలను క్రమంగా పెంచండి; ద్రవాల పరిమితి లేకపోతే వైద్య సూచన మేరకు తాగండి."),B("Follow your clinician’s individualized diet if you have diabetes, kidney disease or other conditions.","మధుమేహం, మూత్రపిండ సమస్యలు, ఇతర పరిస్థితులు ఉంటే వ్యక్తిగత వైద్య ఆహార సూచనలు పాటించండి.")],bad:[B("Avoid foods you are allergic to or those that reliably worsen your symptoms.","అలర్జీ కలిగించే లేదా మీ లక్షణాలను పెంచే ఆహారం తినకండి."),B("Limit alcohol and highly processed foods; avoid alcohol after treatment if advised.","మద్యం, అధికంగా ప్రాసెస్ చేసిన ఆహారాన్ని పరిమితం చేయండి; చికిత్స తర్వాత వైద్యులు చెబితే మద్యం వద్దు."),B("Avoid extreme fasting, detox diets, meal skipping or unnecessary food restrictions.","తీవ్రమైన ఉపవాసం, డిటాక్స్ డైట్లు, భోజనాలు మానడం, అనవసర ఆహార పరిమితులు వద్దు.")]}
];
let lang="en",cat="all",expanded=false,guideIndex=0,openItem=null;
try{if(localStorage.getItem("clinic-language")==="te")lang="te"}catch(_){}
const tr=x=>x[lang];
const $=s=>document.querySelector(s);
function textNodes(){document.documentElement.lang=lang;document.querySelectorAll("[data-en][data-te]").forEach(n=>{n.textContent=n.dataset[lang]});document.querySelectorAll("[data-placeholder-en]").forEach(n=>n.placeholder=n.dataset[lang==="en"?"placeholderEn":"placeholderTe"]);document.querySelectorAll("[data-aria-en]").forEach(n=>n.setAttribute("aria-label",n.dataset[lang==="en"?"ariaEn":"ariaTe"]));$("#lang").textContent=lang==="en"?"తెలుగు":"English";$("#lang").setAttribute("aria-label",lang==="en"?"Switch to Telugu":"Switch to English")}
function renderTreatments(){
$("#filters").innerHTML=Object.entries(cats).map(([key,label])=>'<button type="button" class="'+(cat===key?"active":"")+'" aria-pressed="'+(cat===key)+'" data-cat="'+key+'">'+tr(label)+'</button>').join("");
let list=treatments.map((x,i)=>({...x,index:i})).filter(x=>cat==="all"||x.cat===cat);const showMore=cat==="all"&&list.length>8;
$("#treatment-grid").innerHTML=(showMore&&!expanded?list.slice(0,8):list).map(x=>'<article class="therapy-card"><div role="img" aria-label="'+tr(x.name)+'" class="therapy-photo '+(!x.xy?"generic":"")+'" '+(x.xy?'style="--x:'+x.xy[0]+'%;--y:'+x.xy[1]+'%"':'')+'></div><div class="therapy-body"><div class="card-top"><span class="category">'+tr(cats[x.cat])+'</span><span class="price">'+(x.price?'₹'+x.price.toLocaleString("en-IN"):lang==="en"?"Enquire":"విచారించండి")+'</span></div><h3>'+tr(x.name)+'</h3><p>'+tr(x.desc)+'</p><button class="details" data-therapy="'+x.index+'">'+(lang==="en"?"View details":"వివరాలు చూడండి")+'</button></div></article>').join("");
$("#more-therapies").style.display=showMore?"inline-flex":"none";$("#more-therapies").textContent=expanded?(lang==="en"?"Show fewer therapies":"తక్కువ చికిత్సలు చూపండి"):(lang==="en"?"View all therapies":"అన్ని చికిత్సలు చూడండి");
}
function renderSpecial(){$("#special-grid").innerHTML=special.map((x,i)=>'<article class="special-card"><span class="special-icon">'+x.icon+'</span><h3>'+tr(x.title)+'</h3><p>'+tr(x.desc)+'</p><button class="details" data-special="'+i+'">'+(lang==="en"?"Read care information":"సంరక్షణ వివరాలు")+'</button></article>').join("")}
function renderCare(){$("#care-tabs").innerHTML=guide.map((x,i)=>'<button type="button" data-guide="'+i+'" class="'+(i===guideIndex?"active":"")+'" aria-pressed="'+(i===guideIndex)+'">'+tr(x.title)+'</button>').join("");const g=guide[guideIndex];const headings=guideIndex===2?[B("What to eat","ఏం తినాలి"),B("What to limit or avoid","ఏం తినకూడదు")]:[B("What to do","చేయాల్సినవి"),B("What to avoid","చేయకూడనివి")];$("#care-content").innerHTML=[g.good,g.bad].map((list,i)=>'<section class="guide-panel '+(i?"avoid":"")+'"><h3><span>'+(i?"−":"✓")+'</span>'+tr(headings[i])+'</h3><ul>'+list.map(x=>'<li>'+tr(x)+'</li>').join("")+'</ul></section>').join("")}
function renderDialog(){if(!openItem)return;const x=openItem;$("#dialog-content").innerHTML='<p class="eyebrow">'+(lang==="en"?"TREATMENT INFORMATION":"చికిత్స సమాచారం")+'</p><h2 id="therapy-dialog-heading">'+tr(x.name||x.title)+'</h2>'+(x.price?'<p class="price">₹'+x.price.toLocaleString("en-IN")+' · '+(lang==="en"?"Confirm price with clinic":"ధరను నిర్ధారించుకోండి")+'</p>':'')+'<h3>'+(lang==="en"?"About the treatment":"చికిత్స గురించి")+'</h3><p>'+tr(x.detail)+'</p><h3>'+(lang==="en"?"Precautions & aftercare":"జాగ్రత్తలు & తదుపరి సంరక్షణ")+'</h3><p>'+tr(x.care)+'</p><p class="form-caption">'+(lang==="en"?"Suitability must be assessed by a qualified clinician. Outcomes vary.":"మీకు తగిన చికిత్సను అర్హత కలిగిన వైద్యులు నిర్ణయించాలి. ఫలితాలు మారవచ్చు.")+'</p>'}
function showDetails(x){openItem=x;renderDialog();$("#therapy-dialog").showModal()}
$("#lang").addEventListener("click",()=>{
  lang=lang==="en"?"te":"en";
  try{localStorage.setItem("clinic-language",lang)}catch(_){}
  textNodes();renderTreatments();renderSpecial();renderCare();renderDialog();
  clearBookingDraft();clearBookingErrors();
});
function setMenu(open){$("#nav").classList.toggle("open",open);$("#menu").setAttribute("aria-expanded",String(open))}
$("#menu").addEventListener("click",()=>setMenu(!$("#nav").classList.contains("open")));
$("#nav").addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#nav").classList.contains("open")){setMenu(false);$("#menu").focus()}});
document.addEventListener("click",e=>{if($("#nav").classList.contains("open")&&!$("#nav").contains(e.target)&&!$("#menu").contains(e.target))setMenu(false)});
const menuBreakpoint=window.matchMedia("(max-width: 1100px)");
if(menuBreakpoint.addEventListener)menuBreakpoint.addEventListener("change",()=>setMenu(false));
$("#filters").addEventListener("click",e=>{const c=e.target.closest("[data-cat]");if(c&&Object.prototype.hasOwnProperty.call(cats,c.dataset.cat)){cat=c.dataset.cat;expanded=false;renderTreatments();$("#filters").querySelector('[data-cat="'+cat+'"]')?.focus({preventScroll:true})}});
$("#more-therapies").addEventListener("click",()=>{expanded=!expanded;renderTreatments();if(!expanded)$("#treatments").scrollIntoView()});
$("#treatment-grid").addEventListener("click",e=>{const c=e.target.closest("[data-therapy]");if(c)showDetails(treatments[+c.dataset.therapy])});
$("#special-grid").addEventListener("click",e=>{const c=e.target.closest("[data-special]");if(c)showDetails(special[+c.dataset.special])});
$("#care-tabs").addEventListener("click",e=>{const c=e.target.closest("[data-guide]");if(c&&guide[+c.dataset.guide]){guideIndex=+c.dataset.guide;renderCare();$("#care-tabs").querySelector('[data-guide="'+guideIndex+'"]')?.focus({preventScroll:true})}});
$("#close-dialog").addEventListener("click",()=>$("#therapy-dialog").close());$("#dialog-book").addEventListener("click",()=>$("#therapy-dialog").close());$("#therapy-dialog").addEventListener("click",e=>{if(e.target===$("#therapy-dialog"))$("#therapy-dialog").close()});
function istDate(){
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
  return ["year","month","day"].map(t=>parts.find(x=>x.type===t).value).join("-");
}
$("#date").min=istDate();$("#date").value=istDate();
function clearBookingDraft(){
  $("#booking-status").textContent="";
  const link=$("#booking-draft-link");
  link.hidden=true;link.removeAttribute("href");link.removeAttribute("target");link.textContent="";
}
function clearBookingErrors(){
  ["patient-name","date","time","consent"].forEach(id=>$("#"+id).setCustomValidity(""));
}
function invalidField(id,en,te){
  const field=$("#"+id);field.setCustomValidity(lang==="en"?en:te);field.reportValidity();return null;
}
function buildMessage(){
  const name=$("#patient-name").value.trim(),date=$("#date").value,time=$("#time").value;
  if(!name||name.length>80)return invalidField("patient-name","Please enter a name of 1–80 characters.","దయచేసి 1–80 అక్షరాల పేరు నమోదు చేయండి.");
  const midnight=/^\d{4}-\d{2}-\d{2}$/.test(date)?Date.parse(date+"T00:00:00Z"):NaN;
  if(!Number.isFinite(midnight)||new Date(midnight).toISOString().slice(0,10)!==date||date<istDate())return invalidField("date","Please choose a valid date that is today or later.","ఈ రోజు లేదా ఆ తర్వాత సరైన తేదీని ఎంచుకోండి.");
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return invalidField("time","Please choose a valid time.","దయచేసి సరైన సమయాన్ని ఎంచుకోండి.");
  const requested=Date.parse(date+"T"+time+":00+05:30");
  if(!Number.isFinite(requested)||requested<=Date.now())return invalidField("time","Please choose a future date and time.","భవిష్యత్తులోని తేదీ, సమయం ఎంచుకోండి.");
  if(!$("#consent").checked)return invalidField("consent","Please agree before preparing a message.","మెసేజ్ సిద్ధం చేసే ముందు అంగీకరించండి.");
  const [hours,minutes]=time.split(":").map(Number);
  const displayTime=(hours%12||12)+":"+String(minutes).padStart(2,"0")+(hours>=12?" PM":" AM");
  return lang==="en"?
    "Hello Kerala Ayurveda Clinic, I would like to request an appointment with Dr. Murali Krishna Naik.\n\nPatient name: "+name+"\nPreferred date: "+date+"\nPreferred time: "+displayTime+" IST\n\nPlease confirm availability. Thank you.":
    "నమస్కారం కేరళ ఆయుర్వేద క్లినిక్, డా. మురళీ కృష్ణ నాయక్ గారితో అపాయింట్‌మెంట్ కోరుతున్నాను.\n\nరోగి పేరు: "+name+"\nఅనుకూల తేదీ: "+date+"\nఅనుకూల సమయం: "+displayTime+" IST\n\nదయచేసి అందుబాటును నిర్ధారించండి. ధన్యవాదాలు.";
}
["patient-name","date","time","consent"].forEach(id=>{
  const field=$("#"+id);
  const changed=()=>{clearBookingErrors();clearBookingDraft()};
  field.addEventListener("input",changed);field.addEventListener("change",changed);
});
function sendRequest(channel){
  clearBookingDraft();clearBookingErrors();
  $("#date").min=istDate();
  if(!$("#booking-form").reportValidity())return;
  const msg=buildMessage();if(!msg)return;
  const whatsapp=channel==="whatsapp";
  const subject=lang==="en"?"Appointment request — Kerala Ayurveda Clinic":"అపాయింట్‌మెంట్ అభ్యర్థన — కేరళ ఆయుర్వేద క్లినిక్";
  const url=whatsapp?"https://wa.me/918688263773?text="+encodeURIComponent(msg):
    "mailto:Keralaayurvedicclinic18@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(msg.replace(/\n/g,"\r\n"));
  const fallback=$("#booking-draft-link");fallback.href=url;fallback.hidden=false;
  if(whatsapp)fallback.target="_blank";
  fallback.textContent=whatsapp?(lang==="en"?"Open WhatsApp draft":"WhatsApp మెసేజ్ తెరవండి"):(lang==="en"?"Open email draft":"ఇమెయిల్ డ్రాఫ్ట్ తెరవండి");
  $("#booking-status").textContent=lang==="en"?"Draft link prepared. If your app does not open, use the link below. Nothing has been sent.":"మెసేజ్ లింక్ సిద్ధంగా ఉంది. మీ యాప్ తెరవకపోతే కింది లింక్ ఉపయోగించండి. ఏ మెసేజ్ ఇంకా పంపలేదు.";
  try{if(whatsapp)window.open(url,"_blank","noopener,noreferrer");else location.href=url}catch(_){}
}
$("#booking-form").addEventListener("submit",e=>{e.preventDefault();sendRequest("whatsapp")});
$("#email-book").addEventListener("click",()=>sendRequest("email"));
$("#whatsapp-book").disabled=false;$("#email-book").disabled=false;
$("#year").textContent=new Date().getFullYear();
textNodes();renderTreatments();renderSpecial();renderCare();

const shareUrlElement=$("#clinic-website-url");
const copyLinkStatus=$("#copy-link-status");
const copyLinkButton=$("#copy-website-link");
// The page and app.js live at the site root. Relative URL resolution retains
// a GitHub Pages project subpath while dropping index.html, query and hash.
function getHostedShareUrl(){
  try{
    const root=new URL(".",document.baseURI);
    return root.protocol==="https:"||root.protocol==="http:"?root.href:null;
  }catch(_){return null}
}
const hostedShareUrl=getHostedShareUrl();
function renderShareLink(){
  if(hostedShareUrl){
    shareUrlElement.setAttribute("href",hostedShareUrl);
    shareUrlElement.removeAttribute("aria-disabled");
    shareUrlElement.textContent=hostedShareUrl;
    copyLinkButton.disabled=false;
  }else{
    // Never present a local file path as a public sharing link.
    shareUrlElement.removeAttribute("href");
    shareUrlElement.setAttribute("aria-disabled","true");
    shareUrlElement.textContent=lang==="en"?"Website link available after hosting.":"హోస్ట్ చేసిన తర్వాత వెబ్‌సైట్ లింక్ అందుబాటులో ఉంటుంది.";
    copyLinkButton.disabled=true;
  }
}
renderShareLink();
copyLinkButton.addEventListener("click",async()=>{
  const url=hostedShareUrl;
  if(!url)return;
  let copied=false;
  try {
    if(navigator.clipboard&&navigator.clipboard.writeText){
      await navigator.clipboard.writeText(url);copied=true;
    }
  }catch(_){}
  if(!copied){
    const field=document.createElement("textarea");
    field.value=url;field.setAttribute("readonly","");field.style.position="fixed";field.style.left="0";field.style.top="0";field.style.opacity="0";field.style.pointerEvents="none";
    document.body.appendChild(field);field.focus({preventScroll:true});field.select();field.setSelectionRange(0,url.length);
    try{copied=document.execCommand("copy")}catch(_){}
    field.remove();
    $("#copy-website-link").focus({preventScroll:true});
  }
  if(!copied){
    try{const selection=window.getSelection(),range=document.createRange();range.selectNodeContents(shareUrlElement);selection.removeAllRanges();selection.addRange(range)}catch(_){}
  }
  copyLinkStatus.textContent=copied?(lang==="en"?"Link copied! Paste it into WhatsApp.":"లింక్ కాపీ అయింది! WhatsAppలో పేస్ట్ చేయండి."):(lang==="en"?"Copy is unavailable in this browser. Select and copy the link above.":"ఈ బ్రౌజర్‌లో ఆటోమేటిక్ కాపీ అందుబాటులో లేదు. పై లింక్‌ను ఎంచుకుని కాపీ చేయండి.");
});
$("#lang").addEventListener("click",()=>{copyLinkStatus.textContent="";renderShareLink()});
