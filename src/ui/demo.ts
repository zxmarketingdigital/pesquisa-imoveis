// Versão de demonstração: com VITE_DEMO_EMAIL e VITE_DEMO_SENHA definidos no build, a app entra
// sozinha numa conta demo (dados fictícios) e não mostra o ecrã de login nem o botão "Sair".
const email = import.meta.env.VITE_DEMO_EMAIL as string | undefined;
const senha = import.meta.env.VITE_DEMO_SENHA as string | undefined;

export const DEMO: { email: string; senha: string } | null = email && senha ? { email, senha } : null;
