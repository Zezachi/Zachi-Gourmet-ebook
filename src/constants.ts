import { Chapter, Benefit, Testimonial, FAQItem, GalleryItem } from "./types";
import coverImg from "./assets/images/ebook_cover_1784372209027.jpg";
import logoImg from "./assets/images/zachi_gourmet_logo_1784372225326.jpg";
import chefImg from "./assets/images/chef_ze_zachi_1784372240284.jpg";
import baconImg from "./assets/images/risoto_bacon_carbonara_1784372257499.jpg";
import funghiImg from "./assets/images/risoto_funghi_1784372272409.jpg";
import riceTypesImg from "./assets/images/types_of_rice_1784372288526.jpg";
import lemonImg from "./assets/images/risoto_limao_siciliano_1784372304945.jpg";
import shrimpImg from "./assets/images/risoto_camarao_clean_1784402345677.jpg";

export const IMAGES = {
  cover: coverImg,
  logo: logoImg,
  chef: chefImg,
  bacon: baconImg,
  funghi: funghiImg,
  riceTypes: riceTypesImg,
  lemon: lemonImg,
  shrimp: shrimpImg
};

export const BENEFITS: Benefit[] = [
  {
    id: 1,
    emoji: "🍚",
    title: "Escolha correta do arroz",
    description: "Conheça as diferenças cruciais entre Arbóreo, Carnaroli e Vialone Nano para obter a cremosidade exata."
  },
  {
    id: 2,
    emoji: "🥣",
    title: "Produção dos caldos",
    description: "A alma do risoto. Aprenda caldos de vegetais, carne e frutos do mar claros, perfumados e nutritivos."
  },
  {
    id: 3,
    emoji: "🧈",
    title: "Técnicas profissionais",
    description: "A tostagem exata, a deglaçagem com vinho perfeito e a emulsão final fria (mantecatura) para o ponto ideal."
  },
  {
    id: 4,
    emoji: "🍴",
    title: "Utensílios mais utilizados",
    description: "Use o equipamento certo: as melhores panelas de fundo triplo e colheres de madeira ou silicone para mexer."
  },
  {
    id: 5,
    emoji: "🦐",
    title: "Seleção dos ingredientes",
    description: "A harmonização perfeita de cogumelos frescos, queijos curados, frutos do mar e manteiga de qualidade."
  },
  {
    id: 6,
    emoji: "🍽",
    title: "Empratamento",
    description: "Como apresentar o prato de forma sofisticada e 'all'onda' para impressionar todos à mesa."
  },
  {
    id: 7,
    emoji: "📖",
    title: "Receitas exclusivas",
    description: "Passo a passo detalhado das receitas clássicas italianas e criações contemporâneas do chef."
  }
];

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    number: "01",
    title: "Técnicas e dicas",
    description: "Os segredos térmicos e mecânicos para mexer o arroz. Descubra como regular o fogo e movimentar os grãos para liberar o amido no ponto exato.",
    icon: "Flame"
  },
  {
    id: 2,
    number: "02",
    title: "Principais Utensílios",
    description: "A panela correta de fundo triplo, a colher de risoto com furo e as fontes de calor. Escolher o material adequado evita cozimento desigual e grãos queimados.",
    icon: "ChefHat"
  },
  {
    id: 3,
    number: "03",
    title: "Tipos de arroz e a importância da torrefação",
    description: "Análise prática do Carnaroli e Arbóreo. Aprenda por que a selagem térmica inicial (tostatura) é indispensável para preservar a integridade estrutural do grão.",
    icon: "Sprout"
  },
  {
    id: 4,
    number: "04",
    title: "Como interfere a utilização de ingredientes frescos na produção",
    description: "Como queijos ralados na hora, manteiga extra de qualidade e ervas frescas potencializam o aroma e elevam o nível do seu prato de amador para profissional.",
    icon: "Sparkles"
  },
  {
    id: 5,
    number: "05",
    title: "Sabor, acidez, textura: Utilize vinho branco",
    description: "A química por trás da deglaçagem (sfumatura). Entenda como a acidez do vinho correto corta a gordura, libera aromas e limpa as papilas gustativas.",
    icon: "GlassWater"
  },
  {
    id: 6,
    number: "06",
    title: "Caldos base: a Alma e sabor da preparação",
    description: "Aprenda a fazer caldos aromáticos do zero (vegetal, carne e frango). O segredo de mantê-lo sob fervura branda e adicioná-lo sempre quente.",
    icon: "Soup"
  },
  {
    id: 7,
    number: "07",
    title: "Receitas práticas de sucesso",
    description: "Proporções matemáticas exatas e instruções detalhadas para preparar o Risoto de Funghi, Camarão Cítrico e o clássico Risoto Carbonara.",
    icon: "BookOpen"
  },
  {
    id: 8,
    number: "08",
    title: "Empratamento e finalização dignos de um Chef",
    description: "A física da consistência 'all'onda' e a montagem moderna no prato. Crie um visual elegante com brotos e raspas cítricas digno de restaurante estrelado.",
    icon: "Award"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    stars: 5,
    text: "Finalmente aprendi o ponto correto. Eu sempre fazia risoto empapado, mas a técnica da tostatura e mantecatura fria mudou totalmente meus jantares. Meus amigos adoraram!",
    author: "Mariana Souza",
    role: "Entusiasta da Gastronomia"
  },
  {
    id: 2,
    stars: 5,
    text: "O risoto carbonara foi uma experiência totalmente nova para mim! Só conhecia a versão clássica com macarrão e fiquei surpreso com o resultado. Ficou incrivelmente cremoso e saboroso, totalmente aprovado!",
    author: "Ricardo Alencar",
    role: "Advogado e Cozinheiro de Fim de Semana"
  },
  {
    id: 3,
    stars: 5,
    text: "Vale muito mais do que paguei. Didática direta, fotos de dar água na boca e explicações detalhadas sobre por que cada técnica funciona. Recomendo para qualquer iniciante.",
    author: "Beatriz Mello",
    role: "Estudante de Culinária"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 1,
    title: "Risoto de camarão",
    image: IMAGES.shrimp,
    tag: "Frutos do Mar"
  },
  {
    id: 2,
    title: "Risoto de Cogumelos",
    image: IMAGES.funghi,
    tag: "Clássico"
  },
  {
    id: 3,
    title: "Risoto Carbonara",
    image: IMAGES.bacon,
    tag: "Marcante"
  },
  {
    id: 5,
    title: "Risoto de Limão Siciliano",
    image: IMAGES.lemon,
    tag: "Cítrico"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 1,
    question: "Como recebo o eBook?",
    answer: "O envio é 100% digital e imediato. Logo após a confirmação do pagamento, você receberá um link de download no seu e-mail cadastrado e também poderá baixar na tela de confirmação de compra."
  },
  {
    id: 2,
    question: "Posso baixar no meu celular e computador?",
    answer: "Sim! O arquivo é disponibilizado em formato PDF de alta resolução, otimizado tanto para telas de smartphones, tablets quanto para leitura confortável em computadores."
  },
  {
    id: 3,
    question: "O livro é físico ou impresso?",
    answer: "Este é um eBook (livro digital). O formato digital nos permite oferecer links interativos, alta resolução de imagem e um valor muito mais acessível, sem frete e com entrega imediata."
  },
  {
    id: 4,
    question: "Serve para iniciantes que nunca cozinharam?",
    answer: "Com certeza! O eBook foi desenvolvido pensando justamente em quem nunca fez um risoto. A didática do Chef Zé Zachi vai do absoluto zero, detalhando cada processo de forma simples e visual."
  },
  {
    id: 5,
    question: "Quanto tempo tenho acesso ao material?",
    answer: "O seu acesso é vitalício. Uma vez baixado o PDF, ele é seu para sempre. Você pode salvá-lo em seus dispositivos ou na nuvem para ler quando e onde quiser."
  },
  {
    id: 6,
    question: "Posso imprimir o livro?",
    answer: "Sim, o PDF não possui bloqueios de impressão. Você pode imprimir as receitas que mais gosta ou até o livro completo em sua impressora pessoal ou gráfica de preferência."
  }
];
