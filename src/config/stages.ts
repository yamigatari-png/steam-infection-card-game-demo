// src/config/stages.ts

export type Stage = {
  id: number;
  name: string;
  bg: string;
  meAvatar: string;
  oppAvatar: string;
  oppName?: string;
  aiLevel?: number;
  enemyDeckId?: string;
};

export const STAGES: Stage[] = [
  {
    id: 0,
    name: "Tutorial",
    bg: "/stages/stage-00_fix.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/Tutorial.webp",
    oppName: "チュートリアル",
    aiLevel: 1,
    enemyDeckId: "TUTORIAL_SCARECROW",
  },
  {
    id: 1,
    name: "General",
    bg: "/stages/stage-01.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/ex-soldier1_fix.webp",
    oppName: "モンスターA",
    aiLevel: 2,
    enemyDeckId: "FORMER_SOLDIER_1",
  },
  {
    id: 2,
    name: "General",
    bg: "/stages/stage-02.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/ex-soldier2.webp",
    oppName: "モンスターB",
    aiLevel: 3,
    enemyDeckId: "FORMER_SOLDIER_2",
  },
  {
    id: 3,
    name: "General",
    bg: "/stages/stage-03.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_MERCENARY_1.webp",
    oppName: "モンスターC",
    aiLevel: 4,
    enemyDeckId: "FORMER_MERCENARY_1",
  },
  {
    id: 4,//削除
    name: "General",
    bg: "/stages/stage-04.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_SOLDIER_3.png",
    oppName: "モンスターD",
    aiLevel: 5,
    enemyDeckId: "FORMER_SOLDIER_3",
  },
  {
    id: 5,
    name: "General",
    bg: "/stages/stage-05.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_PRIEST_fix.webp",
    oppName: "モンスターD",
    aiLevel: 6,
    enemyDeckId: "FORMER_PRIEST",
  },
{
    id: 6,
    name: "General",
    bg: "/stages/stage-06.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_BANDIT.webp",
    oppName: "モンスターE",
    aiLevel: 7,
    enemyDeckId: "FORMER_BANDIT",
  },
{
    id: 7,
    name: "General",
    bg: "/stages/stage-07.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_WARRIOR.webp",
    oppName: "モンスターF",
    aiLevel: 8,
    enemyDeckId: "FORMER_WARRIOR",
  },
{
    id: 8,//削除
    name: "General",
    bg: "/stages/stage-07.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_SOLDIER_4.png",
    oppName: "モンスターG",
    aiLevel: 9,
    enemyDeckId: "FORMER_SOLDIER_4",
  },
{
    id: 9,
    name: "General",
    bg: "/stages/stage-07.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_MAGE.webp",
    oppName: "モンスターH",
    aiLevel: 10,
    enemyDeckId: "FORMER_MAGE",
  },
{
    id: 10,
    name: "General",
    bg: "/stages/stage-07.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/BRIDGE_MONSTER.webp",
    oppName: "橋のモンスター",
    aiLevel: 11,
    enemyDeckId: "BRIDGE_MONSTER",
  },
{
    id: 11,
    name: "General",
    bg: "/stages/stage-08.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/WORM.webp",
    oppName: "巨大ワーム",
    aiLevel: 12,
    enemyDeckId: "WORM",
  },
{
    id: 12,
    name: "General",
    bg: "/stages/stage-08.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_DESERT_BOUNTY_HUNTER.webp",
    oppName: "モンスターI",
    aiLevel: 13,
    enemyDeckId: "FORMER_DESERT_BOUNTY_HUNTER",
  },
  {
    id: 13,
    name: "General",
    bg: "/stages/stage-08.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_DESERT_TRIBESMAN.webp",
    oppName: "モンスターJ",
    aiLevel: 14,
    enemyDeckId: "FORMER_DESERT_TRIBESMAN",
  },
{
    id: 14,
    name: "General",
    bg: "/stages/stage-09.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_PIRATE.webp",
    oppName: "モンスターK",
    aiLevel: 15,
    enemyDeckId: "FORMER_PIRATE",
  },
{
    id: 15,
    name: "General",
    bg: "/stages/stage-10.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_DESERT_ADVENTURER.webp",
    oppName: "モンスターL",
    aiLevel: 16,
    enemyDeckId: "FORMER_DESERT_ADVENTURER",
  },
{
    id: 16,
    name: "General",
    bg: "/stages/stage-10.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_MONK_1.webp",
    oppName: "モンスターM",
    aiLevel: 17,
    enemyDeckId: "FORMER_MONK_1",
  },
{
    id: 17,//削除
    name: "General",
    bg: "/stages/stage-11.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_MONK_2.png",
    oppName: "モンスターN",
    aiLevel: 18,
    enemyDeckId: "FORMER_MONK_2",
  },
{
    id: 18,
    name: "General",
    bg: "/stages/stage-12.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/ROSHI.webp",
    oppName: "老師",
    aiLevel: 99,
    enemyDeckId: "ROSHI",
  },
{
    id: 19,
    name: "General",
    bg: "/stages/stage-13.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_TROPICAL_SOLDIER.webp",
    oppName: "モンスターN",
    aiLevel: 19,
    enemyDeckId: "FORMER_TROPICAL_SOLDIER",
  },
{
    id: 20,
    name: "General",
    bg: "/stages/stage-14.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_TROPICAL_BANDIT_2.webp",
    oppName: "モンスターO",
    aiLevel: 20,
    enemyDeckId: "FORMER_TROPICAL_BANDIT_1",
  },
{
    id: 21,//削除
    name: "General",
    bg: "/stages/stage-14.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_TROPICAL_BANDIT_2.png",
    oppName: "モンスターQ",
    aiLevel: 21,
    enemyDeckId: "FORMER_TROPICAL_BANDIT_2",
  },
{
    id: 22,
    name: "General",
    bg: "/stages/stage-15.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_ADVENTURER_3.webp",
    oppName: "モンスターP",
    aiLevel: 22,
    enemyDeckId: "FORMER_ADVENTURER_3",
  },
{
    id: 23,
    name: "General",
    bg: "/stages/stage-16.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_ADVENTURER_4.webp",
    oppName: "モンスターQ",
    aiLevel: 23,
    enemyDeckId: "FORMER_ADVENTURER_4",
  },
{
    id: 24,
    name: "General",
    bg: "/stages/stage-17.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_HERO.webp",
    oppName: "モンスターR",
    aiLevel: 24,
    enemyDeckId: "FORMER_HERO",
  },
{
    id: 25,
    name: "General",
    bg: "/stages/stage-17.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_BUTLER.webp",
    oppName: "モンスターS",
    aiLevel: 25,
    enemyDeckId: "FORMER_BUTLER",
  },
{
    id: 26,
    name: "General",
    bg: "/stages/stage-18.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_MAID.webp",
    oppName: "モンスターT",
    aiLevel: 26,
    enemyDeckId: "FORMER_MAID",
  },
{
    id: 27,
    name: "General",
    bg: "/stages/stage-20.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_KING.webp",
    oppName: "王",
    aiLevel: 27,
    enemyDeckId: "FORMER_KING",
  },
{
    id: 28,
    name: "General",
    bg: "/stages/stage-20.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/MAOU_B.webp",
    oppName: "魔王",
    aiLevel: 28,
    enemyDeckId: "MAOU",
  },

{
    id: 30,
    name: "General",
    bg: "/stages/stage-30.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/king.webp",
    oppName: "王",
    aiLevel: 27,
    enemyDeckId: "king",
  },
{
    id: 31,
    name: "General",
    bg: "/stages/stage-01.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/soldierB.webp",
    oppName: "兵士B",
    aiLevel: 29,
    enemyDeckId: "soldierB",
  },
  {
    id: 32,
    name: "General",
    bg: "/stages/stage-02.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/soldierC.webp",
    oppName: "兵士C",
    aiLevel: 30,
    enemyDeckId: "soldierC",
  },
{
    id: 33,
    name: "General",
    bg: "/stages/stage-31.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/BRIDGE.webp",
    oppName: "橋",
    aiLevel: 31,
    enemyDeckId: "BRIDGE",
  },
{
    id: 34,
    name: "General",
    bg: "/stages/stage-31.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/BANDIT.webp",
    oppName: "盗賊",
    aiLevel: 32,
    enemyDeckId: "BANDIT",
  },
{
    id: 35,
    name: "General",
    bg: "/stages/stage-31.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/HERO.webp",
    oppName: "勇者",
    aiLevel: 33,
    enemyDeckId: "HERO",
  },
{
    id: 36,
    name: "General",
    bg: "/stages/stage-08.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/BOUNTY_HUNTERS.webp",
    oppName: "賞金稼ぎA",
    aiLevel: 34,
    enemyDeckId: "BOUNTY_HUNTERS",
  },
{
    id: 37,
    name: "General",
    bg: "/stages/stage-32.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/PIRATE.webp",
    oppName: "海賊",
    aiLevel: 35,
    enemyDeckId: "PIRATE",
  },
  {
    id: 38,
    name: "General",
    bg: "/stages/stage-16.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/EX_ADVENTURER_2.webp",
    oppName: "冒険者A",
    aiLevel: 36,
    enemyDeckId: "EX_ADVENTURER_2",
  },
  {
    id: 39,
    name: "General",
    bg: "/stages/stage-16.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/EX_ADVENTURER_1.webp",
    oppName: "冒険者B",
    aiLevel: 36,
    enemyDeckId: "EX_ADVENTURER_1",
  },
{
    id: 40,
    name: "General",
    bg: "/stages/stage-20.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_KING.webp",
    oppName: "王",
    aiLevel: 37,
    enemyDeckId: "FORMER_KING2",
  },
{
    id: 41,
    name: "General",
    bg: "/stages/stage-20.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/CARD_SPIRIT.webp",
    oppName: "カードの精霊",
    aiLevel: 38,
    enemyDeckId: "CARD_SPIRIT",
  },
{
    id: 42,
    name: "General",
    bg: "/stages/stage-33.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/tebenekoA.webp",
    oppName: "てべ猫",
    aiLevel: 39,
    enemyDeckId: "tebeneko",
  },



//バベル
  {
    id: 2001,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/soldierB.webp", //兵士B
    oppName: "１階",
    aiLevel: 99,
    enemyDeckId: "soldierB",//STDデッキ
  },
  {
    id: 2002,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/ex-soldier1_fix.webp", //元兵士B
    oppName: "２階",
    aiLevel: 99,
    enemyDeckId: "FORMER_MERCENARY_1",
  },
{
    id: 2003,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/soldierC.webp", //兵士C
    oppName: "３階",
    aiLevel: 99,
    enemyDeckId: "soldierC",// 生食デッキ
  },
{
    id: 2004,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/ex-soldier2.webp", //元兵士C
    oppName: "４階",
    aiLevel: 99,
    enemyDeckId: "FORMER_PRIEST",
  },
{
    id: 2005,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/BANDIT.webp", //盗賊
    oppName: "５階",
    aiLevel: 99,
    enemyDeckId: "FORMER_SOLDIER_2",
  },
{
    id: 2006,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_BANDIT.webp", //元盗賊
    oppName: "６階",
    aiLevel: 99,
    enemyDeckId: "FORMER_BANDIT",//NTMデッキ
  },
{
    id: 2007,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/BRIDGE.webp", //橋
    oppName: "７階",
    aiLevel: 99,
    enemyDeckId: "BRIDGE",//抗菌薬カウンターデッキ
  },
  {
    id: 2008,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/BRIDGE_MONSTER.webp", //橋のモンスター
    oppName: "８階",
    aiLevel: 99,
    enemyDeckId: "FORMER_WARRIOR",// 外科手術劣化デッキ
  },
{
    id: 2009,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/BOUNTY_HUNTERS.webp", //賞金稼ぎ
    oppName: "９階",
    aiLevel: 99,
    enemyDeckId: "WORM",// TB劣化デッキ
  },
{
    id: 2010,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_DESERT_BOUNTY_HUNTER.webp", //元賞金稼ぎ
    oppName: "１０階",
    aiLevel: 99,
    enemyDeckId: "FORMER_DESERT_BOUNTY_HUNTER",//クレブデッキ
  },
  {
    id: 2011,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/PIRATE.webp", //海賊
    oppName: "１１階",
    aiLevel: 99,
    enemyDeckId: "PIRATE",//邪魔デッキ
  },
{
    id: 2012,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_PIRATE.webp", //元海賊
    oppName: "１２階",
    aiLevel: 99,
    enemyDeckId: "FORMER_MONK_1",// 動物接触劣化デッキ
  },
{
    id: 2013,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/冒険者A.webp", //冒険者A
    oppName: "１３階",
    aiLevel: 99,
    enemyDeckId: "EX_ADVENTURER_2",// フゾバクデッキ
  },
{
    id: 2014,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/EX_ADVENTURER_2.webp", //元冒険者A
    oppName: "１４階",
    aiLevel: 99,
    enemyDeckId: "FORMER_SOLDIER_4",// HIV劣化デッキ
  },
  {
    id: 2015,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/冒険者B.webp", //冒険者B
    oppName: "１５階",
    aiLevel: 99,
    enemyDeckId: "EX_ADVENTURER_1",// 血流感染/CVデッキ
  },
{
    id: 2016,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/EX_ADVENTURER_1.webp", //元冒険者B
    oppName: "１６階",
    aiLevel: 99,
    enemyDeckId: "FORMER_DESERT_ADVENTURER",// 海外渡航デッキ
  },
  {
    id: 2017,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/冒険者C.webp", //冒険者C
    oppName: "１７階",
    aiLevel: 99,
    enemyDeckId: "FORMER_ADVENTURER_4",// 免疫不全デッキ
  },
{
    id: 2018,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_ADVENTURER_4.webp", //元冒険者C
    oppName: "１８階",
    aiLevel: 99,
    enemyDeckId: "FORMER_DESERT_TRIBESMAN",// 対抗菌薬デッキ
  },
  {
    id: 2019,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/冒険者D.webp", //冒険者D
    oppName: "１９階",
    aiLevel: 99,
    enemyDeckId: "FORMER_ADVENTURER_3",// サルモネラデッキ
  },
{
    id: 2020,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_ADVENTURER_3.webp", //元冒険者D
    oppName: "２０階",
    aiLevel: 99,
    enemyDeckId: "EX_ADVENTURER_1",// 血流感染/CVデッキ
  },
  {
    id: 2021,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/HERO.webp", //勇者
    oppName: "２１階",
    aiLevel: 99,
    enemyDeckId: "HERO",// 重ね置きデッキ
  },
{
    id: 2022,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_HERO.webp", //元勇者
    oppName: "２２階",
    aiLevel: 99,
    enemyDeckId: "FORMER_TROPICAL_SOLDIER",// ウイルスデッキ
  },
{
    id: 2023,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/執事.webp", //執事
    oppName: "２３階",
    aiLevel: 99,
    enemyDeckId: "FORMER_BUTLER",// 外科手術デッキ
  },
{
    id: 2024,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_BUTLER.webp", //元執事
    oppName: "２４階",
    aiLevel: 99,
    enemyDeckId: "FORMER_MAGE",//先輩デッキ劣化
  },
  {
    id: 2025,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/メイド.webp", //メイド
    oppName: "２５階",
    aiLevel: 99,
    enemyDeckId: "CARD_SPIRIT",// HIVデッキ
  },
{
    id: 2026,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_MAID.webp", //元メイド
    oppName: "２６階",
    aiLevel: 99,
    enemyDeckId: "FORMER_MAID",// 動物接触デッキ
  },
  {
    id: 2027,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/king.webp", //王
    oppName: "２７階",
    aiLevel: 99,
    enemyDeckId: "king",// レジオネラデッキ
  },
{
    id: 2028,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/FORMER_KING.webp", //元王
    oppName: "２８階",
    aiLevel: 99,
    enemyDeckId: "FORMER_KING2",// 医療崩壊デッキ
  },
  {
    id: 2029,
    name: "General",
    bg: "/stages/stage-B1.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/ROSHI.webp", //老師
    oppName: "２９階",
    aiLevel: 99,
    enemyDeckId: "tebeneko",// TBデッキ
  },
{
    id: 2030,
    name: "General",
    bg: "/stages/stage-B2.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/元老師.webp", //元老師
    oppName: "３０階",
    aiLevel: 99,
    enemyDeckId: "ROSHI",//老師デッキ
  },
  {
    id: 2031,
    name: "General",
    bg: "/stages/stage-B3.webp",
    meAvatar: "/avatars/me_doctor.webp",
    oppAvatar: "/avatars/図1.webp", //先輩
    oppName: "３１階",
    aiLevel: 99,
    enemyDeckId: "先輩",
  },
];

// ★ stageId（= Stage.id）で引く
export function getStage(stageId: number): Stage {
  return STAGES.find(s => s.id === stageId) ?? STAGES[0];
}
