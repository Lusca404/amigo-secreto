// ===============================================================
//  🎄 CONFIGURAÇÃO DO AMIGO SECRETO (Firebase)
//  Estas chaves são públicas por natureza: quem protege os dados
//  são as regras do Firestore (arquivo firestore.rules).
// ===============================================================
self.AMIGO_SECRETO_CONFIG = {
  FIREBASE: {
    apiKey: "AIzaSyDZW1X_YwL8dzEi-uV7n6fRP_GpHgQ7Jl4",
    authDomain: "amigo-secreto-familia-51f22.firebaseapp.com",
    projectId: "amigo-secreto-familia-51f22",
    storageBucket: "amigo-secreto-familia-51f22.firebasestorage.app",
    messagingSenderId: "797912608331",
    appId: "1:797912608331:web:f7a44e86508d587fd327ce"
  },
  // Chave pública das notificações (Firebase → Configurações do projeto → Cloud Messaging → Certificados push da Web)
  VAPID_KEY: ""
};
