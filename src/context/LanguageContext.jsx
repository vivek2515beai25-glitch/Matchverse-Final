import { createContext, useContext, useEffect, useRef, useState } from 'react';

const LanguageContext = createContext(null);

// Shared interface dictionary. The DOM translator below applies these strings
// across every route, including dynamically rendered cards, dialogs and support.
const DICTIONARY = {
  hi: {
    'Discover':'खोजें','Matches':'मैच','Messages':'संदेश','My profile':'मेरी प्रोफ़ाइल','Profile':'प्रोफ़ाइल','Preferences':'पसंद','Notifications':'सूचनाएँ','Updates':'अपडेट','Plans':'प्लान','Help':'सहायता','Help Centre':'सहायता केंद्र','About':'परिचय','Log in':'लॉग इन','Log out':'लॉग आउट','Join free':'मुफ़्त जुड़ें','Sign up':'साइन अप','Welcome back':'वापसी पर स्वागत है','Create an account':'खाता बनाएँ','Create your profile':'अपनी प्रोफ़ाइल बनाएँ','Full name':'पूरा नाम','Age':'उम्र','Gender':'लिंग','Email address':'ईमेल पता','Password':'पासवर्ड','Confirm password':'पासवर्ड की पुष्टि करें','Interests':'रुचियाँ','Save changes':'बदलाव सहेजें','Cancel':'रद्द करें','Back to home':'होम पर जाएँ','About MatchVerse':'MatchVerse के बारे में','Discover people':'लोगों को खोजें','How matching works':'मैचिंग कैसे काम करती है','How it works':'यह कैसे काम करता है','Find common ground':'साझी रुचियाँ खोजें','Shared interests':'साझी रुचियाँ','Start exploring':'खोज शुरू करें','Open my discover feed':'मेरा डिस्कवर फ़ीड खोलें','Choose your MatchVerse plan':'अपना MatchVerse प्लान चुनें','Free':'मुफ़्त','Pro':'प्रो','Premium':'प्रीमियम','per month':'प्रति माह','Secure checkout preview':'सुरक्षित भुगतान पूर्वावलोकन','Sample QR code for presentation only — it cannot accept payments.':'केवल प्रदर्शन के लिए नमूना QR कोड — इससे भुगतान नहीं हो सकता।','Simulate successful payment':'सफल भुगतान का डेमो करें','Get quick answers from our automated support assistant.':'हमारे स्वचालित सहायता सहायक से तुरंत जवाब पाएँ।','What can we help you with?':'हम आपकी किस तरह मदद कर सकते हैं?','Did the automated solution not work?':'क्या स्वचालित समाधान काम नहीं आया?','For more assistance, call:':'अधिक सहायता के लिए कॉल करें:','Send':'भेजें','Report':'रिपोर्ट करें','Block':'ब्लॉक करें','Like':'पसंद','Pass':'आगे बढ़ें','Loading…':'लोड हो रहा है…','Questions, answered plainly.':'आपके सवालों के सीधे जवाब।','Ready to find your common ground?':'अपनी साझी रुचियाँ खोजने के लिए तैयार हैं?','A connection starts when the interest goes both ways.':'कनेक्शन तब शुरू होता है जब रुचि दोनों ओर से हो।','Meet people through the things you genuinely have in common. Explore interests, discover compatibility and make room for a good conversation.':'उन चीज़ों के ज़रिए लोगों से मिलें जो आप सच में साझा करते हैं। रुचियाँ जानें, अनुकूलता खोजें और अच्छी बातचीत की शुरुआत करें।','Choose a language for the interface. Your preference is saved on this device.':'वेबसाइट की भाषा चुनें। आपकी पसंद इस डिवाइस पर सेव होगी।','English':'अंग्रेज़ी','Hindi':'हिन्दी','Punjabi':'पंजाबी','Spanish':'स्पेनिश','French':'फ़्रेंच','Search':'खोजें','All interests':'सभी रुचियाँ','Minimum age':'न्यूनतम उम्र','Maximum age':'अधिकतम उम्र','Preferred city':'पसंदीदा शहर','Name A–Z':'नाम A–Z','No conversations yet. Visit Matches and start a conversation.':'अभी कोई बातचीत नहीं है। मैच पर जाएँ और बातचीत शुरू करें।','Start a conversation':'बातचीत शुरू करें','Conversations':'बातचीत','Safety tools':'सुरक्षा उपकरण','Limitations':'सीमाएँ','Support':'सहायता','FAQ':'अक्सर पूछे जाने वाले सवाल','Features':'विशेषताएँ','Log in to see people who share your interests.':'अपनी रुचियाँ साझा करने वाले लोगों को देखने के लिए लॉग इन करें।','Pick your interests and we will highlight who shares them.':'अपनी रुचियाँ चुनें और हम समान रुचियों वाले लोगों को दिखाएँगे।'
  },
  pa: {
    'Discover':'ਖੋਜੋ','Matches':'ਮੈਚ','Messages':'ਸੁਨੇਹੇ','My profile':'ਮੇਰੀ ਪ੍ਰੋਫ਼ਾਈਲ','Profile':'ਪ੍ਰੋਫ਼ਾਈਲ','Preferences':'ਪਸੰਦਾਂ','Notifications':'ਸੂਚਨਾਵਾਂ','Updates':'ਅੱਪਡੇਟ','Plans':'ਪਲਾਨ','Help':'ਮਦਦ','Help Centre':'ਮਦਦ ਕੇਂਦਰ','About':'ਜਾਣਕਾਰੀ','Log in':'ਲੌਗ ਇਨ','Log out':'ਲੌਗ ਆਊਟ','Join free':'ਮੁਫ਼ਤ ਜੁੜੋ','Sign up':'ਸਾਈਨ ਅੱਪ','Welcome back':'ਵਾਪਸੀ ਤੇ ਜੀ ਆਇਆਂ ਨੂੰ','Create an account':'ਖਾਤਾ ਬਣਾਓ','Create your profile':'ਆਪਣੀ ਪ੍ਰੋਫ਼ਾਈਲ ਬਣਾਓ','Full name':'ਪੂਰਾ ਨਾਮ','Age':'ਉਮਰ','Gender':'ਲਿੰਗ','Email address':'ਈਮੇਲ ਪਤਾ','Password':'ਪਾਸਵਰਡ','Confirm password':'ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ','Interests':'ਰੁਚੀਆਂ','Save changes':'ਬਦਲਾਅ ਸੰਭਾਲੋ','Cancel':'ਰੱਦ ਕਰੋ','Back to home':'ਮੁੱਖ ਪੰਨੇ ਤੇ ਜਾਓ','About MatchVerse':'MatchVerse ਬਾਰੇ','Discover people':'ਲੋਕਾਂ ਨੂੰ ਖੋਜੋ','How matching works':'ਮੈਚਿੰਗ ਕਿਵੇਂ ਕੰਮ ਕਰਦੀ ਹੈ','How it works':'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ','Find common ground':'ਸਾਂਝੀਆਂ ਰੁਚੀਆਂ ਲੱਭੋ','Shared interests':'ਸਾਂਝੀਆਂ ਰੁਚੀਆਂ','Start exploring':'ਖੋਜ ਸ਼ੁਰੂ ਕਰੋ','Open my discover feed':'ਮੇਰੀ ਖੋਜ ਫੀਡ ਖੋਲ੍ਹੋ','Choose your MatchVerse plan':'ਆਪਣਾ MatchVerse ਪਲਾਨ ਚੁਣੋ','Free':'ਮੁਫ਼ਤ','Pro':'ਪ੍ਰੋ','Premium':'ਪ੍ਰੀਮੀਅਮ','per month':'ਪ੍ਰਤੀ ਮਹੀਨਾ','Secure checkout preview':'ਸੁਰੱਖਿਅਤ ਭੁਗਤਾਨ ਝਲਕ','Sample QR code for presentation only — it cannot accept payments.':'ਸਿਰਫ਼ ਪ੍ਰਦਰਸ਼ਨ ਲਈ ਨਮੂਨਾ QR ਕੋਡ — ਇਸ ਨਾਲ ਭੁਗਤਾਨ ਨਹੀਂ ਹੋ ਸਕਦਾ।','Simulate successful payment':'ਸਫਲ ਭੁਗਤਾਨ ਦਾ ਡੈਮੋ ਕਰੋ','Get quick answers from our automated support assistant.':'ਸਾਡੇ ਆਟੋਮੈਟਿਕ ਮਦਦ ਸਹਾਇਕ ਤੋਂ ਤੁਰੰਤ ਜਵਾਬ ਲਵੋ।','What can we help you with?':'ਅਸੀਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦੇ ਹਾਂ?','Did the automated solution not work?':'ਕੀ ਆਟੋਮੈਟਿਕ ਹੱਲ ਕੰਮ ਨਹੀਂ ਆਇਆ?','For more assistance, call:':'ਹੋਰ ਮਦਦ ਲਈ ਕਾਲ ਕਰੋ:','Send':'ਭੇਜੋ','Report':'ਰਿਪੋਰਟ ਕਰੋ','Block':'ਬਲੌਕ ਕਰੋ','Like':'ਪਸੰਦ','Pass':'ਅੱਗੇ ਜਾਓ','Loading…':'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…','Questions, answered plainly.':'ਤੁਹਾਡੇ ਸਵਾਲਾਂ ਦੇ ਸਿੱਧੇ ਜਵਾਬ।','Ready to find your common ground?':'ਆਪਣੀਆਂ ਸਾਂਝੀਆਂ ਰੁਚੀਆਂ ਲੱਭਣ ਲਈ ਤਿਆਰ ਹੋ?','A connection starts when the interest goes both ways.':'ਜਦੋਂ ਦੋਵਾਂ ਪਾਸਿਆਂ ਤੋਂ ਰੁਚੀ ਹੋਵੇ ਤਾਂ ਕਨੈਕਸ਼ਨ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।','Meet people through the things you genuinely have in common. Explore interests, discover compatibility and make room for a good conversation.':'ਉਨ੍ਹਾਂ ਗੱਲਾਂ ਰਾਹੀਂ ਲੋਕਾਂ ਨੂੰ ਮਿਲੋ ਜੋ ਤੁਸੀਂ ਸੱਚਮੁੱਚ ਸਾਂਝੀਆਂ ਕਰਦੇ ਹੋ। ਰੁਚੀਆਂ ਜਾਣੋ, ਅਨੁਕੂਲਤਾ ਲੱਭੋ ਅਤੇ ਚੰਗੀ ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰੋ।','Choose a language for the interface. Your preference is saved on this device.':'ਵੈੱਬਸਾਈਟ ਦੀ ਭਾਸ਼ਾ ਚੁਣੋ। ਤੁਹਾਡੀ ਪਸੰਦ ਇਸ ਡਿਵਾਈਸ ਤੇ ਸੰਭਾਲੀ ਜਾਵੇਗੀ।','English':'ਅੰਗਰੇਜ਼ੀ','Hindi':'ਹਿੰਦੀ','Punjabi':'ਪੰਜਾਬੀ','Spanish':'ਸਪੈਨਿਸ਼','French':'ਫ਼ਰਾਂਸੀਸੀ','Search':'ਖੋਜੋ','All interests':'ਸਾਰੀਆਂ ਰੁਚੀਆਂ','Minimum age':'ਘੱਟੋ-ਘੱਟ ਉਮਰ','Maximum age':'ਵੱਧ ਤੋਂ ਵੱਧ ਉਮਰ','Preferred city':'ਪਸੰਦੀਦਾ ਸ਼ਹਿਰ','Name A–Z':'ਨਾਮ A–Z','No conversations yet. Visit Matches and start a conversation.':'ਹਾਲੇ ਕੋਈ ਗੱਲਬਾਤ ਨਹੀਂ। ਮੈਚ ਵਿੱਚ ਜਾਓ ਅਤੇ ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰੋ।','Start a conversation':'ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰੋ','Conversations':'ਗੱਲਬਾਤਾਂ','Safety tools':'ਸੁਰੱਖਿਆ ਸਾਧਨ','Limitations':'ਸੀਮਾਵਾਂ','Support':'ਮਦਦ','FAQ':'ਆਮ ਸਵਾਲ','Features':'ਖਾਸੀਅਤਾਂ','Log in to see people who share your interests.':'ਆਪਣੀਆਂ ਰੁਚੀਆਂ ਸਾਂਝੀਆਂ ਕਰਨ ਵਾਲੇ ਲੋਕਾਂ ਨੂੰ ਦੇਖਣ ਲਈ ਲੌਗ ਇਨ ਕਰੋ।','Pick your interests and we will highlight who shares them.':'ਆਪਣੀਆਂ ਰੁਚੀਆਂ ਚੁਣੋ ਅਤੇ ਅਸੀਂ ਸਾਂਝੀਆਂ ਰੁਚੀਆਂ ਵਾਲੇ ਲੋਕ ਦਿਖਾਵਾਂਗੇ।'
  },
  es: {
    'Discover':'Descubrir','Matches':'Coincidencias','Messages':'Mensajes','My profile':'Mi perfil','Profile':'Perfil','Preferences':'Preferencias','Notifications':'Notificaciones','Updates':'Novedades','Plans':'Planes','Help':'Ayuda','Help Centre':'Centro de ayuda','About':'Acerca de','Log in':'Iniciar sesión','Log out':'Cerrar sesión','Join free':'Únete gratis','Sign up':'Registrarse','Welcome back':'Te damos la bienvenida','Create an account':'Crear una cuenta','Create your profile':'Crea tu perfil','Full name':'Nombre completo','Age':'Edad','Gender':'Género','Email address':'Correo electrónico','Password':'Contraseña','Confirm password':'Confirmar contraseña','Interests':'Intereses','Save changes':'Guardar cambios','Cancel':'Cancelar','Back to home':'Volver al inicio','About MatchVerse':'Acerca de MatchVerse','Discover people':'Descubre personas','How matching works':'Cómo funciona la compatibilidad','How it works':'Cómo funciona','Find common ground':'Encuentra intereses comunes','Shared interests':'Intereses compartidos','Start exploring':'Empieza a explorar','Open my discover feed':'Abrir mi feed','Choose your MatchVerse plan':'Elige tu plan de MatchVerse','Free':'Gratis','Pro':'Pro','Premium':'Premium','per month':'al mes','Secure checkout preview':'Vista previa del pago seguro','Sample QR code for presentation only — it cannot accept payments.':'Código QR de muestra para presentación; no acepta pagos.','Simulate successful payment':'Simular pago exitoso','Get quick answers from our automated support assistant.':'Obtén respuestas rápidas de nuestro asistente automático.','What can we help you with?':'¿En qué podemos ayudarte?','Did the automated solution not work?':'¿No funcionó la solución automática?','For more assistance, call:':'Para más ayuda, llama al:','Send':'Enviar','Report':'Reportar','Block':'Bloquear','Like':'Me gusta','Pass':'Pasar','Loading…':'Cargando…','Questions, answered plainly.':'Respuestas claras a tus preguntas.','Ready to find your common ground?':'¿Listo para encontrar intereses comunes?','A connection starts when the interest goes both ways.':'Una conexión comienza cuando el interés es mutuo.','Meet people through the things you genuinely have in common. Explore interests, discover compatibility and make room for a good conversation.':'Conoce personas a través de lo que realmente tenéis en común. Explora intereses, descubre compatibilidad y abre espacio para una buena conversación.','Choose a language for the interface. Your preference is saved on this device.':'Elige el idioma de la interfaz. Tu preferencia se guarda en este dispositivo.','English':'Inglés','Hindi':'Hindi','Punjabi':'Punyabí','Spanish':'Español','French':'Francés','Search':'Buscar','All interests':'Todos los intereses','Minimum age':'Edad mínima','Maximum age':'Edad máxima','Preferred city':'Ciudad preferida','Name A–Z':'Nombre A–Z','No conversations yet. Visit Matches and start a conversation.':'Aún no hay conversaciones. Visita Coincidencias para empezar una.','Start a conversation':'Iniciar una conversación','Conversations':'Conversaciones','Safety tools':'Herramientas de seguridad','Limitations':'Limitaciones','Support':'Soporte','FAQ':'Preguntas frecuentes','Features':'Funciones','Log in to see people who share your interests.':'Inicia sesión para ver personas que comparten tus intereses.','Pick your interests and we will highlight who shares them.':'Elige tus intereses y destacaremos a quienes los comparten.'
  },
  fr: {
    'Discover':'Découvrir','Matches':'Matchs','Messages':'Messages','My profile':'Mon profil','Profile':'Profil','Preferences':'Préférences','Notifications':'Notifications','Updates':'Actualités','Plans':'Forfaits','Help':'Aide','Help Centre':'Centre d’aide','About':'À propos','Log in':'Connexion','Log out':'Déconnexion','Join free':'Rejoindre gratuitement','Sign up':'Inscription','Welcome back':'Bon retour','Create an account':'Créer un compte','Create your profile':'Créez votre profil','Full name':'Nom complet','Age':'Âge','Gender':'Genre','Email address':'Adresse e-mail','Password':'Mot de passe','Confirm password':'Confirmer le mot de passe','Interests':'Centres d’intérêt','Save changes':'Enregistrer','Cancel':'Annuler','Back to home':'Retour à l’accueil','About MatchVerse':'À propos de MatchVerse','Discover people':'Découvrir des personnes','How matching works':'Comment fonctionne la compatibilité','How it works':'Comment ça marche','Find common ground':'Trouver des points communs','Shared interests':'Centres d’intérêt communs','Start exploring':'Commencer à explorer','Open my discover feed':'Ouvrir mon fil de découverte','Choose your MatchVerse plan':'Choisissez votre forfait MatchVerse','Free':'Gratuit','Pro':'Pro','Premium':'Premium','per month':'par mois','Secure checkout preview':'Aperçu du paiement sécurisé','Sample QR code for presentation only — it cannot accept payments.':'Code QR de démonstration uniquement ; aucun paiement ne peut être effectué.','Simulate successful payment':'Simuler un paiement réussi','Get quick answers from our automated support assistant.':'Obtenez des réponses rapides de notre assistant automatisé.','What can we help you with?':'Comment pouvons-nous vous aider ?','Did the automated solution not work?':'La solution automatique n’a pas fonctionné ?','For more assistance, call:':'Pour obtenir de l’aide, appelez le :','Send':'Envoyer','Report':'Signaler','Block':'Bloquer','Like':'J’aime','Pass':'Passer','Loading…':'Chargement…','Questions, answered plainly.':'Des réponses claires à vos questions.','Ready to find your common ground?':'Prêt à trouver vos points communs ?','A connection starts when the interest goes both ways.':'Une connexion commence lorsque l’intérêt est réciproque.','Meet people through the things you genuinely have in common. Explore interests, discover compatibility and make room for a good conversation.':'Rencontrez des personnes grâce à vos véritables points communs. Explorez les intérêts, découvrez votre compatibilité et faites place à une belle conversation.','Choose a language for the interface. Your preference is saved on this device.':'Choisissez la langue de l’interface. Votre préférence est enregistrée sur cet appareil.','English':'Anglais','Hindi':'Hindi','Punjabi':'Pendjabi','Spanish':'Espagnol','French':'Français','Search':'Rechercher','All interests':'Tous les centres d’intérêt','Minimum age':'Âge minimum','Maximum age':'Âge maximum','Preferred city':'Ville préférée','Name A–Z':'Nom A–Z','No conversations yet. Visit Matches and start a conversation.':'Aucune conversation. Consultez vos matchs pour commencer.','Start a conversation':'Démarrer une conversation','Conversations':'Conversations','Safety tools':'Outils de sécurité','Limitations':'Limites','Support':'Assistance','FAQ':'Questions fréquentes','Features':'Fonctionnalités','Log in to see people who share your interests.':'Connectez-vous pour voir les personnes qui partagent vos intérêts.','Pick your interests and we will highlight who shares them.':'Choisissez vos centres d’intérêt et nous mettrons en avant ceux qui les partagent.'
  }
};


// Additional page copy used throughout Discover, Profiles, Matches, Messages and Support.
Object.assign(DICTIONARY.hi, {
  'A little more detail can help people get to know you.':'थोड़ी और जानकारी लोगों को आपको जानने में मदद करती है।',
  'Add a short bio, your city and the interests that make you, you.':'एक छोटा परिचय, अपना शहर और अपनी रुचियाँ जोड़ें।',
  "Choose what matters when you're exploring profiles.":'प्रोफ़ाइल देखते समय अपनी पसंद चुनें।',
  'Explore by city, interests, age range and the things you want to find.':'शहर, रुचियों, उम्र और अपनी पसंद के आधार पर खोजें।',
  'Keep mutual matches and demo conversations together in one place.':'अपने म्यूचुअल मैच और डेमो बातचीत एक जगह रखें।',
  'Like profiles, discover mutual matches and start a conversation in the demo.':'प्रोफ़ाइल पसंद करें, म्यूचुअल मैच खोजें और डेमो में बातचीत शुरू करें।',
  'Start with a shared interest or ask about something in their profile.':'किसी साझा रुचि से शुरुआत करें या उनकी प्रोफ़ाइल के बारे में पूछें।',
  'Useful nudges to help you get more from MatchVerse.':'MatchVerse का बेहतर उपयोग करने के लिए उपयोगी सुझाव।',
  'Every profile has a Report and a Block option.':'हर प्रोफ़ाइल में रिपोर्ट और ब्लॉक का विकल्प है।',
  'These preferences are saved locally.':'ये पसंद इस डिवाइस पर सेव होती हैं।'
});
Object.assign(DICTIONARY.pa, {
  'A little more detail can help people get to know you.':'ਥੋੜ੍ਹੀ ਹੋਰ ਜਾਣਕਾਰੀ ਲੋਕਾਂ ਨੂੰ ਤੁਹਾਨੂੰ ਜਾਣਨ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ।',
  'Add a short bio, your city and the interests that make you, you.':'ਛੋਟਾ ਪਰਿਚਯ, ਆਪਣਾ ਸ਼ਹਿਰ ਅਤੇ ਆਪਣੀਆਂ ਰੁਚੀਆਂ ਸ਼ਾਮਲ ਕਰੋ।',
  "Choose what matters when you're exploring profiles.":'ਪ੍ਰੋਫ਼ਾਈਲਾਂ ਵੇਖਦੇ ਸਮੇਂ ਆਪਣੀਆਂ ਪਸੰਦਾਂ ਚੁਣੋ।',
  'Explore by city, interests, age range and the things you want to find.':'ਸ਼ਹਿਰ, ਰੁਚੀਆਂ, ਉਮਰ ਅਤੇ ਆਪਣੀ ਪਸੰਦ ਅਨੁਸਾਰ ਖੋਜੋ।',
  'Keep mutual matches and demo conversations together in one place.':'ਆਪਣੇ ਮਿਊਚੁਅਲ ਮੈਚ ਅਤੇ ਡੈਮੋ ਗੱਲਬਾਤ ਇੱਕ ਥਾਂ ਰੱਖੋ।',
  'Like profiles, discover mutual matches and start a conversation in the demo.':'ਪ੍ਰੋਫ਼ਾਈਲ ਪਸੰਦ ਕਰੋ, ਮਿਊਚੁਅਲ ਮੈਚ ਲੱਭੋ ਅਤੇ ਡੈਮੋ ਵਿੱਚ ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰੋ।',
  'Start with a shared interest or ask about something in their profile.':'ਸਾਂਝੀ ਰੁਚੀ ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ ਜਾਂ ਉਨ੍ਹਾਂ ਦੀ ਪ੍ਰੋਫ਼ਾਈਲ ਬਾਰੇ ਪੁੱਛੋ।',
  'Useful nudges to help you get more from MatchVerse.':'MatchVerse ਦਾ ਵਧੀਆ ਤਜਰਬਾ ਲੈਣ ਲਈ ਲਾਭਦਾਇਕ ਸੁਝਾਅ।'
});
Object.assign(DICTIONARY.es, {
  'A little more detail can help people get to know you.':'Un poco más de información ayuda a que te conozcan mejor.',
  'Add a short bio, your city and the interests that make you, you.':'Añade una breve biografía, tu ciudad y tus intereses.',
  "Choose what matters when you're exploring profiles.":"Elige lo que más te importa al explorar perfiles.",
  'Explore by city, interests, age range and the things you want to find.':'Explora por ciudad, intereses, edad y lo que buscas.',
  'Keep mutual matches and demo conversations together in one place.':'Reúne tus coincidencias mutuas y conversaciones de demostración.',
  'Like profiles, discover mutual matches and start a conversation in the demo.':'Da me gusta a perfiles, encuentra coincidencias y conversa en la demo.',
  'Start with a shared interest or ask about something in their profile.':'Empieza con un interés común o pregunta por algo de su perfil.',
  'Useful nudges to help you get more from MatchVerse.':'Consejos útiles para aprovechar MatchVerse.'
});
Object.assign(DICTIONARY.fr, {
  'A little more detail can help people get to know you.':'Quelques détails supplémentaires aident les autres à mieux vous connaître.',
  'Add a short bio, your city and the interests that make you, you.':'Ajoutez une courte bio, votre ville et vos centres d’intérêt.',
  "Choose what matters when you're exploring profiles.":"Choisissez vos critères lorsque vous explorez les profils.",
  'Explore by city, interests, age range and the things you want to find.':'Explorez par ville, centres d’intérêt, tranche d’âge et préférences.',
  'Keep mutual matches and demo conversations together in one place.':'Retrouvez vos matchs réciproques et conversations de démonstration au même endroit.',
  'Like profiles, discover mutual matches and start a conversation in the demo.':'Aimez des profils, trouvez des matchs réciproques et démarrez une conversation dans la démo.',
  'Start with a shared interest or ask about something in their profile.':'Commencez par un intérêt commun ou posez une question sur son profil.',
  'Useful nudges to help you get more from MatchVerse.':'Des conseils utiles pour profiter pleinement de MatchVerse.'
});

// Engagement feature translations shared across the signed-in experience.
Object.assign(DICTIONARY.hi, { 'DAILY MATCH':'आज का मैच','Your daily spark':'आज का खास सुझाव','A featured profile picked from your shared interests and preferences.':'आपकी साझा रुचियों और पसंद के आधार पर चुनी गई प्रोफ़ाइल।','FIND YOUR COMMON GROUND':'अपनी समान रुचियाँ खोजें','Browse all':'सभी देखें','Swipe mode':'स्वाइप मोड','A LITTLE SPARK ✨':'एक छोटी-सी शुरुआत ✨','You sent a like!':'आपने पसंद किया!','Keep discovering':'खोज जारी रखें','View matches':'मैच देखें','A real mutual match requires the other person to like you back.':'वास्तविक मैच तभी होगा जब दूसरा व्यक्ति भी आपको पसंद करे।' });
Object.assign(DICTIONARY.pa, { 'DAILY MATCH':'ਅੱਜ ਦਾ ਮੈਚ','Your daily spark':'ਅੱਜ ਦੀ ਖ਼ਾਸ ਸਿਫ਼ਾਰਸ਼','A featured profile picked from your shared interests and preferences.':'ਤੁਹਾਡੀਆਂ ਸਾਂਝੀਆਂ ਰੁਚੀਆਂ ਅਤੇ ਪਸੰਦਾਂ ਦੇ ਆਧਾਰ ’ਤੇ ਚੁਣੀ ਪ੍ਰੋਫ਼ਾਈਲ।','FIND YOUR COMMON GROUND':'ਆਪਣੀਆਂ ਸਾਂਝੀਆਂ ਰੁਚੀਆਂ ਲੱਭੋ','Browse all':'ਸਭ ਵੇਖੋ','Swipe mode':'ਸਵਾਈਪ ਮੋਡ','A LITTLE SPARK ✨':'ਇੱਕ ਛੋਟੀ ਜਿਹੀ ਸ਼ੁਰੂਆਤ ✨','You sent a like!':'ਤੁਸੀਂ ਪਸੰਦ ਕੀਤਾ!','Keep discovering':'ਖੋਜ ਜਾਰੀ ਰੱਖੋ','View matches':'ਮੈਚ ਵੇਖੋ','A real mutual match requires the other person to like you back.':'ਅਸਲ ਮੈਚ ਲਈ ਦੂਜੇ ਵਿਅਕਤੀ ਵੱਲੋਂ ਵੀ ਪਸੰਦ ਕਰਨਾ ਜ਼ਰੂਰੀ ਹੈ।' });
Object.assign(DICTIONARY.es, { 'DAILY MATCH':'CITA DIARIA','Your daily spark':'Tu conexión del día','A featured profile picked from your shared interests and preferences.':'Un perfil destacado según vuestros intereses y preferencias compartidos.','FIND YOUR COMMON GROUND':'ENCUENTRA LO QUE TENÉIS EN COMÚN','Browse all':'Ver todos','Swipe mode':'Modo deslizar','A LITTLE SPARK ✨':'UNA PEQUEÑA CHISPA ✨','You sent a like!':'¡Has enviado un me gusta!','Keep discovering':'Seguir descubriendo','View matches':'Ver coincidencias','A real mutual match requires the other person to like you back.':'Para que haya una coincidencia mutua, la otra persona también debe indicar que le gustas.' });
Object.assign(DICTIONARY.fr, { 'DAILY MATCH':'RENCONTRE DU JOUR','Your daily spark':'Votre suggestion du jour','A featured profile picked from your shared interests and preferences.':'Un profil sélectionné selon vos intérêts et préférences communs.','FIND YOUR COMMON GROUND':'TROUVEZ VOS POINTS COMMUNS','Browse all':'Tout parcourir','Swipe mode':'Mode défilement','A LITTLE SPARK ✨':'UNE PETITE ÉTINCELLE ✨','You sent a like!':'Vous avez envoyé un J’aime !','Keep discovering':'Continuer à découvrir','View matches':'Voir les matchs','A real mutual match requires the other person to like you back.':'Un vrai match réciproque nécessite que l’autre personne vous aime aussi.' });

const LANGUAGES = [
  { code: 'en', label: 'English' }, { code: 'hi', label: 'हिन्दी' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ' }, { code: 'es', label: 'Español' }, { code: 'fr', label: 'Français' }
];

const originals = new WeakMap();
function translateDocument(lang) {
  const dictionary = DICTIONARY[lang] || {};
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const original = originals.get(node);
    const trimmed = original.trim();
    if (!trimmed) continue;
    const translated = dictionary[trimmed];
    if (translated) node.nodeValue = original.replace(trimmed, translated);
    else if (lang === 'en') node.nodeValue = original;
  }
  document.querySelectorAll('input[placeholder],textarea[placeholder],button[aria-label],input[aria-label],select[aria-label], [title]').forEach((el) => {
    ['placeholder','aria-label','title'].forEach((attr) => {
      if (!el.hasAttribute(attr)) return;
      const key = `${attr}:${el.tagName}:${el.getAttribute(attr)}`;
      if (!el.dataset[`original${attr}`]) el.dataset[`original${attr}`] = el.getAttribute(attr);
      const original = el.dataset[`original${attr}`];
      if (dictionary[original]) el.setAttribute(attr, dictionary[original]);
      else if (lang === 'en') el.setAttribute(attr, original);
    });
  });
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('matchverse_lang') || 'en');
  const observerRef = useRef(null);
  useEffect(() => {
    localStorage.setItem('matchverse_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dataset.language = lang;
    translateDocument(lang);
    observerRef.current?.disconnect();
    observerRef.current = new MutationObserver(() => translateDocument(lang));
    observerRef.current.observe(document.body, { childList: true, subtree: true });
    return () => observerRef.current?.disconnect();
  }, [lang]);
  const t = (key) => (DICTIONARY[lang]?.[key] || key);
  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);

export function LanguageSelect() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const current = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0];
  useEffect(() => {
    const close = (e) => { if (e.key === 'Escape' || (e.type === 'mousedown' && boxRef.current && !boxRef.current.contains(e.target))) setOpen(false); };
    document.addEventListener('mousedown', close); document.addEventListener('keydown', close);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', close); };
  }, []);
  return <div className="lang" ref={boxRef}>
    <button type="button" className="lang-button" aria-expanded={open} onClick={() => setOpen(!open)}>🌐 {current.label} ▾</button>
    {open && <ul className="lang-menu">{LANGUAGES.map((item) => <li key={item.code}><button type="button" lang={item.code} aria-pressed={item.code === lang} onClick={() => { setLang(item.code); setOpen(false); }}>{item.label}</button></li>)}</ul>}
  </div>;
}
