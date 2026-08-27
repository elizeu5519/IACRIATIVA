export const LINKS = {
  instagram: "https://www.instagram.com/okleinai?igsh=MThlamp0dXdmenRscg==",
  whatsapp: "https://chat.whatsapp.com/HpnjNOFaE7iCHIoeEnH0Nh",
  curso: "https://bit.ly/CURSOOKLEINAI",
};

export interface ArtPiece {
  id: string;
  title: string;
  prompt: string;
  model: string;
  ratio: "portrait" | "landscape" | "square";
  src: string;
}

export const GALLERY: ArtPiece[] = [
  {
    id: "samurai",
    title: "Samurai de Neon",
    prompt:
      "retrato cinematográfico de um samurai cyberpunk, capacete com neon ciano brilhante, beco de Tóquio sob chuva, letreiros holográficos em kanji, luz de recorte dramática, névoa volumétrica, 8k",
    model: "Midjourney v6",
    ratio: "portrait",
    src: "https://image.qwenlm.ai/generated-images/93baf1fc-fe4a-4203-9dd8-a5fe649fd408/_result.png",
  },
  {
    id: "cidade",
    title: "Cidade Suspensa",
    prompt:
      "cidade flutuante surreal com cachoeiras de água bioluminescente turquesa caindo de ilhas de rocha levitantes, árvores colossais, veículos voadores, amanhecer épico com raios de luz",
    model: "Midjourney v6",
    ratio: "landscape",
    src: "https://image.qwenlm.ai/generated-images/006a395a-cf2b-4513-9bfa-7a9665b6d3aa/_result.png",
  },
  {
    id: "lobo",
    title: "Lobo de Cromo",
    prompt:
      "escultura de lobo em metal cromado líquido com reflexos prismáticos iridescentes, uivando, fundo preto de estúdio, highlights em ciano e verde-lima, render hiper-realista, octane",
    model: "DALL·E 3",
    ratio: "square",
    src: "https://image.qwenlm.ai/generated-images/d602377e-707f-4774-ba5f-e296aa33a063/_result.png",
  },
  {
    id: "astronauta",
    title: "Jardim do Astronauta",
    prompt:
      "astronauta sentado num campo de flores bioluminescentes gigantes, noite, esporos de luz flutuando como vagalumes, paleta azul-profundo e teal com núcleos âmbar, sci-fi onírico",
    model: "Stable Diffusion XL",
    ratio: "portrait",
    src: "https://image.qwenlm.ai/generated-images/debf46ea-4e42-4327-8e90-71a6f5be9db0/_result.png",
  },
  {
    id: "carro",
    title: "Rota das Duas Luas",
    prompt:
      "carro esportivo cromado retro-futurista em alta velocidade numa rodovia deserta do deserto à noite, duas luas no céu, rastros de luz em longa exposição, estética synthwave, ângulo baixo",
    model: "Midjourney v6",
    ratio: "landscape",
    src: "https://image.qwenlm.ai/generated-images/de6bd9b6-a1ea-424d-97c0-43448b823c73/_result.png",
  },
  {
    id: "beija-flor",
    title: "Beija-Flor de Fibra Óptica",
    prompt:
      "macro de um beija-flor feito inteiramente de vidro transparente com penas de fibra óptica brilhando em ciano, lima e âmbar, bokeh circular, refrações prismáticas, 8k",
    model: "DALL·E 3",
    ratio: "portrait",
    src: "https://image.qwenlm.ai/generated-images/807638f1-c9e0-421e-a023-d0b2271fff6c/_result.png",
  },
  {
    id: "dragao",
    title: "Dragão da Tempestade",
    prompt:
      "dragão colossal formado por nuvens de tempestade e relâmpagos crepitantes sobre picos de montanha, luzes de vilarejo ao longe, céu apocalíptico, raios de luz rompendo as nuvens, épico",
    model: "Stable Diffusion XL",
    ratio: "landscape",
    src: "https://image.qwenlm.ai/generated-images/85ba6578-abb8-4271-a418-d4f2444adea4/_result.png",
  },
  {
    id: "catedral",
    title: "Catedral Submersa",
    prompt:
      "interior de catedral de cristal submersa com vitrais de cristal aqua luminoso, feixes de sol atravessando água azul-profunda, cardumes e águas-vivas brilhantes, atmosfera etérea",
    model: "Midjourney v6",
    ratio: "portrait",
    src: "https://image.qwenlm.ai/generated-images/f16031ea-a2a5-4938-83ac-e681ebe6b66c/_result.png",
  },
];

export interface ConsoleDemo {
  id: string;
  prompt: string;
  src: string;
  model: string;
}

export const CONSOLE_DEMOS: ConsoleDemo[] = [
  {
    id: "demo-samurai",
    prompt: "samurai cyberpunk, neon ciano, chuva, Tóquio à noite, cinematográfico, 8k",
    src: "https://image.qwenlm.ai/generated-images/93baf1fc-fe4a-4203-9dd8-a5fe649fd408/_result.png",
    model: "MJ v6.1",
  },
  {
    id: "demo-dragao",
    prompt: "dragão de nuvens de tempestade e relâmpagos, montanhas, épico, ultra wide",
    src: "https://image.qwenlm.ai/generated-images/85ba6578-abb8-4271-a418-d4f2444adea4/_result.png",
    model: "SDXL Turbo",
  },
  {
    id: "demo-cidade",
    prompt: "cidade flutuante, cachoeiras bioluminescentes, amanhecer, matte painting épica",
    src: "https://image.qwenlm.ai/generated-images/006a395a-cf2b-4513-9bfa-7a9665b6d3aa/_result.png",
    model: "MJ v6.1",
  },
  {
    id: "demo-lobo",
    prompt: "lobo de cromo líquido, reflexos prismáticos, fundo preto, render octane 8k",
    src: "https://image.qwenlm.ai/generated-images/d602377e-707f-4774-ba5f-e296aa33a063/_result.png",
    model: "DALL·E 3",
  },
];

export const MARQUEE_TERMS = [
  "cinematic lighting",
  "8k ultra detail",
  "volumetric fog",
  "octane render",
  "neon noir",
  "bioluminescent",
  "ray tracing",
  "golden hour",
  "hyperreal",
  "wide angle 24mm",
  "prismatic",
  "matte painting",
  "concept art",
  "bokeh",
  "synthwave",
  "god rays",
];

export interface Step {
  n: string;
  title: string;
  desc: string;
  tags: string[];
}

export const STEPS: Step[] = [
  {
    n: "01",
    title: "Conceito & Referência",
    desc: "Toda imagem incrível nasce antes do prompt. Você aprende a construir a visão: moodboard, estética-alvo, paleta e a pergunta que muda tudo — qual emoção essa imagem precisa provocar?",
    tags: ["moodboard", "estética", "intenção"],
  },
  {
    n: "02",
    title: "Engenharia de Prompt",
    desc: "A estrutura em camadas que eu uso em toda criação profissional: sujeito + ambiente + luz + lente + estilo. Cada camada com pesos, palavras-gatilho e a ordem certa para a IA obedecer.",
    tags: ["camadas", "pesos", "palavras-gatilho"],
  },
  {
    n: "03",
    title: "Geração & Iteração",
    desc: "A primeira versão nunca é a final. Variações, seeds controladas, negative prompts e re-rolls estratégicos até a imagem chegar exatamente no que você imaginou — ou além.",
    tags: ["variations", "seeds", "negative prompt"],
  },
  {
    n: "04",
    title: "Refino & Upscale",
    desc: "O acabamento que separa o amador do profissional: correção de artefatos, upscale 4x sem perder detalhe, pós-produção e exportação pronta para vender ou publicar.",
    tags: ["upscale 4x", "inpainting", "pós-produção"],
  },
];

export interface Skill {
  title: string;
  desc: string;
  icon: string;
  span: string;
  accent: "neon" | "lime" | "amber" | "hot";
  extra?: string;
}

export const SKILLS: Skill[] = [
  {
    title: "Midjourney do zero ao avançado",
    desc: "Parâmetros, estilos, --sref, --cref e os comandos que 90% dos usuários nunca descobriram.",
    icon: "grid",
    span: "md:col-span-2",
    accent: "neon",
    extra: "/imagine prompt: sua ideia --ar 16:9 --stylize 750 --v 6.1",
  },
  {
    title: "DALL·E 3 & ChatGPT",
    desc: "Prompts conversacionais que extraem o máximo do modelo da OpenAI.",
    icon: "spark",
    span: "",
    accent: "lime",
  },
  {
    title: "Stable Diffusion + ComfyUI",
    desc: "Fluxos locais, LoRAs e controle total da geração sem pagar nada.",
    icon: "chip",
    span: "",
    accent: "amber",
  },
  {
    title: "Fotorrealismo & iluminação",
    desc: "Luz de cinema, lentes reais e texturas que enganam qualquer olho humano.",
    icon: "lens",
    span: "",
    accent: "hot",
  },
  {
    title: "Personagens consistentes",
    desc: "O mesmo personagem em qualquer cena, pose ou estilo — o segredo dos projetos sérios.",
    icon: "face",
    span: "",
    accent: "neon",
  },
  {
    title: "Upscale & restauração",
    desc: "De 1024px a impressões gigantes sem perder um pixel de nitidez.",
    icon: "layers",
    span: "",
    accent: "lime",
  },
  {
    title: "Monetização da sua arte",
    desc: "Como transformar prompts em renda: encomendas, prints, assets e freelas internacionais.",
    icon: "coin",
    span: "md:col-span-2",
    accent: "amber",
    extra: "R$ 0 → primeira venda em até 30 dias com o plano de ação do curso",
  },
];

export const STATS = [
  { value: 12, suffix: "", label: "módulos completos" },
  { value: 87, suffix: "+", label: "aulas práticas" },
  { value: 3500, suffix: "+", label: "alunos criadores" },
  { value: 4.9, suffix: "★", label: "avaliação média", decimals: 1 },
];
