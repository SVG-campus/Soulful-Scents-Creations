import wingsHeartPink from "@assets/2025-09-26_18-51-39_000_1771124842316.jpeg";
import blueRose from "@assets/2026-01-08_12-52-21_000_1771124817169.png";
import dragonEgg from "@assets/2026-02-13_20-23-20_000_1771124831782.jpeg";
import floralBouquet from "@assets/2026-01-10_20-40-33_499_1771128682261.jpeg";
import redRoseSculpture from "@assets/2025-08-24_16-45-13_739_1771128713613.jpeg";
import santaCandle from "@assets/2025-11-26_18-19-46_088_1771124852841.jpeg";
import bicycleCandle from "@assets/2026-01-08_12-51-48_000_1771124835387.jpeg";
import wingsHeart from "@assets/2025-09-26_18-51-39_000_(2026-02-12T02_52_14.972)_1771124837551.jpeg";
import wineCandleSnow from "@assets/2026-01-04_19-53-59_000_1771124829285.png";
import pinkCandleSnow from "@assets/2026-01-04_19-21-59_000_1771124840054.png";
import pinkBallCandle from "@assets/2026-01-04_19-56-12_000_1771124844173.jpeg";
import giftWrapped from "@assets/2025-10-24_19-04-39_000_1771124850639.png";
import pedidoMama from "@assets/2026-01-12_19-55-35_311_1771128680141.jpeg";
import candleCollection from "@assets/2026-01-08_12-51-05_000_1771128684125.png";
import happyBirthdayJane from "@assets/2026-01-04_19-59-39_000_1771128694360.png";
import merryChristmasSandra from "@assets/2026-01-04_20-04-15_000_1771128696192.png";
import whiteBicycle from "@assets/2025-09-12_15-29-00_475_1771128676142.jpeg";
import valentinesCandle from "@assets/2026-02-11_11-39-11_142_1771128710679.jpeg";
import whiteRoseGlass from "@assets/2025-08-09_15-35-53_000_1771128669428.png";
import heartCandle from "@assets/2025-08-09_15-35-04_000_1771128698139.png";
import pinkBlueRoseSnow from "@assets/2026-01-04_19-55-05_000_1771129224538.jpeg";
import whiteFlowerGlass from "@assets/2025-08-09_15-36-31_000_1771129226171.png";
import dogFigurine from "@assets/2025-09-10_15-34-42_000_1771129242838.png";
import redSantaHat from "@assets/2026-01-14_14-32-02_000_1771129245061.png";
import roseCake from "@assets/2026-01-06_16-04-20_000_1771129246802.png";
import twoToneFlower from "@assets/2025-08-09_15-37-09_000_1771129249637.png";
import dragonEgg2 from "@assets/2025-07-22_17-54-31_836_1771129254157.jpeg";
import giftBoxCandle from "@assets/2025-07-29_02-33-53_000_1771129256018.png";

export interface GalleryItem {
  src: string;
  title: string;
  category: string;
}

export const featuredGalleryItems: GalleryItem[] = [
  { src: wingsHeartPink, title: "Corazon Alado R&M", category: "Bodas" },
  { src: floralBouquet, title: "Bouquet Floral Artesanal", category: "Arreglos" },
  { src: redRoseSculpture, title: "Rosa Roja Escultorica", category: "Figurillas" },
  { src: dragonEgg, title: "Dragon Escultorico", category: "Figurillas" },
  { src: blueRose, title: "Rosa Azul Personalizada", category: "Bautizos" },
  { src: pedidoMama, title: "Pedido para Mama", category: "Regalos" },
];

export const allGalleryItems: GalleryItem[] = [
  { src: wingsHeartPink, title: "Corazon Alado R&M", category: "Bodas" },
  { src: floralBouquet, title: "Bouquet Floral Artesanal", category: "Arreglos" },
  { src: redRoseSculpture, title: "Rosa Roja Escultorica", category: "Figurillas" },
  { src: dragonEgg, title: "Dragon Escultorico", category: "Figurillas" },
  { src: blueRose, title: "Rosa Azul Personalizada", category: "Bautizos" },
  { src: pedidoMama, title: "Pedido para Mama", category: "Regalos" },
  { src: wingsHeart, title: "Corazon Alado J&M", category: "Bodas" },
  { src: bicycleCandle, title: "Bicicleta con Flores", category: "Regalos" },
  { src: candleCollection, title: "Coleccion de Copas", category: "Fiestas" },
  { src: santaCandle, title: "Santa Claus Navidad", category: "Navidad" },
  { src: merryChristmasSandra, title: "Feliz Navidad Sandra", category: "Navidad" },
  { src: happyBirthdayJane, title: "Feliz Cumpleanos Jane", category: "Cumpleanos" },
  { src: valentinesCandle, title: "Vela San Valentin", category: "Amor" },
  { src: whiteBicycle, title: "Bicicleta Blanca", category: "Figurillas" },
  { src: wineCandleSnow, title: "Copa Floral Invernal", category: "Celebraciones" },
  { src: pinkCandleSnow, title: "Copa Festiva Navidad", category: "Fiestas" },
  { src: pinkBallCandle, title: "Copa Rosa Elegante", category: "Cumpleanos" },
  { src: whiteRoseGlass, title: "Rosa Blanca en Copa", category: "Elegante" },
  { src: heartCandle, title: "Vela Corazon", category: "Amor" },
  { src: giftWrapped, title: "Vela Envuelta para Regalo", category: "Regalos" },
  { src: pinkBlueRoseSnow, title: "Rosa Azul en Nieve", category: "Arreglos" },
  { src: whiteFlowerGlass, title: "Flor Blanca en Copa", category: "Elegante" },
  { src: dogFigurine, title: "Perrito Figurilla", category: "Figurillas" },
  { src: redSantaHat, title: "Gorro de Santa Rojo", category: "Navidad" },
  { src: roseCake, title: "Pastel de Rosas", category: "Celebraciones" },
  { src: twoToneFlower, title: "Vela Bicolor con Flor", category: "Arreglos" },
  { src: dragonEgg2, title: "Dragon en Huevo Rosa", category: "Figurillas" },
  { src: giftBoxCandle, title: "Vela Suculenta en Caja", category: "Regalos" },
];
