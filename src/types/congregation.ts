export interface Congregation {
  NUC: string; // Congregation Number, ex: 110.05.00001
  name: string;
  countryCode: string;        // ppp
  stateCode: string;          // ee
  geoLocation: string;
  country: string;
  state: string;
  city: string;
  administrativePost: string;
  locality: string;
  photoUrl?: string;
  foundationDate: string;

  founder: {
    name: string;
    role: string;
    phone: string;
    email: string;
    photoUrl?: string;
  };

  currentLeaderNIM: string;   // Número de Identificação do Membro
}
