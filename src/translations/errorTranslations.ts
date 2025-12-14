// Temporary error translations until we complete the full translations.ts update
import { Language } from './translations';

export const errorTranslations: Record<Language, {
  fullNameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  phoneRequired: string;
  phoneInvalid: string;
}> = {
  en: {
    fullNameRequired: "Full name is required",
    emailRequired: "Email is required",
    emailInvalid: "Please enter a valid email address",
    phoneRequired: "Phone number is required",
    phoneInvalid: "Please enter a valid phone number (7-15 digits)",
  },
  ar: {
    fullNameRequired: "الاسم الكامل مطلوب",
    emailRequired: "البريد الإلكتروني مطلوب",
    emailInvalid: "يرجى إدخال عنوان بريد إلكتروني صحيح",
    phoneRequired: "رقم الهاتف مطلوب",
    phoneInvalid: "يرجى إدخال رقم هاتف صحيح (7-15 رقمًا)",
  },
  de: {
    fullNameRequired: "Vollständiger Name ist erforderlich",
    emailRequired: "E-Mail ist erforderlich",
    emailInvalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
    phoneRequired: "Telefonnummer ist erforderlich",
    phoneInvalid: "Bitte geben Sie eine gültige Telefonnummer ein (7-15 Ziffern)",
  },
  it: {
    fullNameRequired: "Il nome completo è obbligatorio",
    emailRequired: "L'email è obbligatoria",
    emailInvalid: "Inserisci un indirizzo email valido",
    phoneRequired: "Il numero di telefono è obbligatorio",
    phoneInvalid: "Inserisci un numero di telefono valido (7-15 cifre)",
  },
};
