export const hardwareList = [
  {
    id: 1,
    name: "AMD Ryzen 5 5600X",
    image: require("../img/processador.png"),
    desc: "Processador de alto desempenho para jogos e multitarefas.",
    details: {
        fabricante: "AMD",
        série: "Ryzen 5",
        modelo: "5600X",
        socket: "AM4",
        cores: 6,
        threads: 12,
        baseClock: "3.7 GHz",
        boostClock: "4.6 GHz",
        lithography: "7nm",
        tdp: "65W",
        cache: "L2 3MB / L3 32MB",
        suporte_de_memória: "DDR4 3200MHz",
        gpu_integrada: "Não possui",
        cooler: "Wraith Stealth incluso",
        uso: "Indicado para jogos, streaming e trabalho pesado.",
        garantia: "3 anos"
    }
  },

  {
    id: 2,
    name: "NVIDIA GeForce RTX 3060",
    image: require("../img/gpu.png"),
    desc: "Placa de vídeo potente para jogos em Full HD e QHD.",
    details: {
      fabricante: "NVIDIA",
      série: "RTX 30",
      modelo: "RTX 3060",
      vram: "12GB GDDR6",
      coreClock: "1.32 GHz",
      boostClock: "1.78 GHz",
      interface_de_memoria: "192-bit",
      tdp: "170W",
      PSU_recomendada: "550W",
      rayTracing: "Sim",
      dlss: "Sim",
      conectores: "HDMI 2.1, DisplayPort 1.4a",
      uso: "Jogos modernos, edição de vídeo, IA e streaming.",
      garantia: "3 anos"
    }
  },

  {
    id: 3,
    name: "16GB DDR4 3200MHz",
    image: require("../img/ram.png"),
    desc: "Memória RAM rápida e eficiente para multitarefas.",
    details: {
      fabricante: "Corsair",
      série: "Vengeance LPX",
      capacidade: "16GB (2x8GB)",
      velocidade: "3200MHz",
      tipo: "DDR4",
      voltagem: "1.35V",
      latência: "CL16",
      uso: "Ideal para jogos e uso profissional.",
      garantia: "Garantia vitalícia"
    }
  },

  {
    id: 4,
    name: "SSD NVMe 1TB",
    image: require("../img/ssd.png"),
    desc: "SSD ultrarrápido para carregamentos instantâneos.",
    details: {
      fabricante: "Kingston",
      modelo: "NV2",
      capacidade: "1TB",
      tipo: "NVMe PCIe 4.0",
      velocidade_de_leitura: "3500MB/s",
      velocidade_de_escrita: "2800MB/s",
      durabilidade: "300 TBW",
      uso: "Perfeito para jogos e softwares pesados.",
      garantia: "3 anos"
    }
  },

  {
    id: 5,
    name: "Fonte 650W 80 Plus Bronze",
    image: require("../img/fonte.png"),
    desc: "Fonte segura e eficiente com certificação 80 Plus.",
    details: {
      fabricante: "Corsair",
      modelo: "CX 650",
      potência: "650W",
      certificação: "80 Plus Bronze",
      modular: "Não",
      voltagem: "100–240V",
      proteções: "OVP, OPP, SCP, UVP",
      uso: "Recomendada para PCs gamers intermediários.",
      garantia: "5 anos"
    }
  },

  {
    id: 6,
    name: "Gabinete Gamer Mid Tower",
    image: require("../img/gabinete.png"),
    desc: "Gabinete com ótimo fluxo de ar, lateral e frente de vidro.",
    details: {
      fabricante: "Redragon",
      modelo: "Aquário",
      ventiladores_incluidos: "3x 120mm RGB",
      painel: "Vidro temperado",
      suporte_de_placa_mae: "ATX, mATX, Mini-ITX",
      suporte_de_armazenamento: "2x SSD + 2x HDD",
      frontIO: "USB 3.0, USB 2.0, Áudio",
      uso: "Ideal para montagem de PC gamer moderno.",
      garantia: "1 ano"
    }
  },

  {
    id: 7,
    name: "Water Cooler 240mm",
    image: require("../img/watercooler.png"),
    desc: "Refrigeração líquida eficiente para overclock.",
    details: {
      fabricante: "DeepCool",
      modelo: "LE240 V2",
      tamanho_do_radiador: "240mm",
      velocidade_do_ventilador: "500–1800 RPM",
      nivel_de_barulho: "≤ 30 dB",
      compatibilidade: "Intel e AMD",
      uso: "Perfeito para processadores de alto desempenho.",
      garantia: "3 anos"
    }
  },

  {
    id: 8,
    name: "Placa-mãe B550",
    image: require("../img/placamae.png"),
    desc: "Placa-mãe confiável com suporte a Ryzen.",
    details: {
      fabricante: "ASUS",
      modelo: "TUF Gaming B550M-Plus",
      socket: "AM4",
      chipset: "B550",
      suporte_de_memoria: "DDR4 até 4800MHz",
      pcie: "PCIe 4.0",
      armazenamento: "2x M.2 + SATA",
      conectividade: "USB 3.2, HDMI, DP",
      uso: "Base para um PC gamer moderno.",
      garantia: "3 anos"
    }
  },

  {
    id: 9,
    name: "Cooler Phantom Spirit 120mm",
    image: require("../img/cooler.png"),
    desc: "Ventoinha de alto desempenho e baixo ruído para gabinetes e coolers de CPU.",
    details: {
        fabricante: "Thermalright",
        modelo: "TL-C12B",
        tamanho_do_ventilador: "120mm",
        velocidade_do_ventilador: "até 1500 RPM",
        nivel_de_barulho: "≈ 25.6 dB",
        suporte_TDP: "N/A (é apenas a ventoinha, não possui TDP)",
        compatibilidade: "Radiadores, coolers de CPU e gabinetes 120mm PWM",
        garantia: "2 anos"
  }
  },

  {
    id: 10,
    name: "HD 2TB 7200RPM",
    image: require("../img/hd.png"),
    desc: "Armazenamento grande e confiável para uso geral.",
    details: {
      fabricante: "Seagate",
      modelo: "Barracuda",
      capacidade: "2TB",
      velocidade: "7200RPM",
      buffer: "256MB",
      interface: "SATA III",
      uso: "Ideal para jogos e arquivos pesados.",
      garantia: "2 anos"
    }
  }
];
