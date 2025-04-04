export interface Congregation {
  id: string; // ID único da congregação
  nuc: string; // Número da congregação no formato ppp.ee.ccccc
  name: string; // Nome da congregação
  location: string; // Localização geográfica
  country: string; // País
  state: string; // Estado/Província
  city: string; // Cidade/Distrito
  administrativePost?: string; // Posto Administrativo (opcional)
  locality?: string; // Localidade (opcional)
  photo?: string; // Foto (opcional)
  foundationDate: Date; // Data de fundação
  implantatorName: string; // Nome do implantador
  implantatorRole: string; // Cargo do implantador
  implantatorPhone: string; // Telemóvel do implantador
  implantatorEmail: string; // Email do implantador
  implantatorPhoto?: string; // Foto do implantador (opcional)
  currentLeaderNIM: string; // NIM do líder atual
}