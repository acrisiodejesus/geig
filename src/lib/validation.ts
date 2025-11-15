import { securityConfig } from '@/config/security';

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export function sanitizeString(input: string): string {
  return input.trim().replace(/[<>]/g, '');
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): boolean {
  // Mínimo 8 caracteres, pelo menos uma letra maiúscula, uma minúscula e um número
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
  return passwordRegex.test(password);
}

export function validateFile(file: File): void {
  if (!securityConfig.upload.allowedTypes.includes(file.type)) {
    throw new ValidationError('Tipo de arquivo não permitido');
  }

  if (file.size > securityConfig.upload.maxSize) {
    throw new ValidationError('Arquivo muito grande');
  }
}

export function sanitizeObject<T extends Record<string, any>>(obj: T): T {
  const sanitized: Record<string, any> = {};

  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeString(value);
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeObject(value);
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized as T;
}

export function validateCongregationData(data: any): void {
  const requiredFields = ['name', 'countryCode', 'stateCode'];
  const missingFields = requiredFields.filter(field => !data[field]);

  if (missingFields.length > 0) {
    throw new ValidationError(`Campos obrigatórios faltando: ${missingFields.join(', ')}`);
  }

  if (data.name && data.name.length < 3) {
    throw new ValidationError('Nome da congregação deve ter pelo menos 3 caracteres');
  }

  if (data.planter?.email && !validateEmail(data.planter.email)) {
    throw new ValidationError('Email do implantador inválido');
  }
}

export function validateMemberData(data: any): void {
  const requiredFields = ['name', 'birthday', 'country'];
  const missingFields = requiredFields.filter(field => !data[field]);

  if (missingFields.length > 0) {
    throw new ValidationError(`Campos obrigatórios faltando: ${missingFields.join(', ')}`);
  }

  if (data.name && data.name.length < 3) {
    throw new ValidationError('Nome do membro deve ter pelo menos 3 caracteres');
  }

  if (data.email && !validateEmail(data.email)) {
    throw new ValidationError('Email inválido');
  }
} 