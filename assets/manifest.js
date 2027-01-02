// Eastern Slot Public Test Asset Manifest
// 3-Tier Character Separation:
//   1. HUD Medallion Icons : *_sd.webp (existing front-facing icons — always active!)
//   2. Normal Top-Stage    : normalChibis -> chibi_walk_*.webp (sample-UI cute 3-head chibi; falls back to *_sd.webp)
//   3. AT Flight / Battle  : atFlyPortraits -> ally_fly_*.webp (falls back to bigPortraits -> ally_big_*.webp!)
window.SLOT_ASSET_MANIFEST = {
  basePath: '../assets/',
  normalChibis: {
    reimu: true,         // chibi/chibi_reimu_walk1.png (サンプルUI風・2.8頭身5コマアニメ対応!!)
    marisa: true,        // chibi/chibi_marisa_walk1.png (7コマアニメ対応!!)
    youmu: false,        // chibi_walk_youmu.webp
    cirno: true,         // chibi/chibi_cirno_cast.png (2.8頭身安地演出＆霧の湖カメオ統一!!)
    meiling: true        // chibi/chibi_meiling_sleep.png (居眠り・キック・尻上げダウン完備!!)
  },
  chibiAnimSets: {
    reimu: true,         // chibi/chibi_reimu_{walk1,walk2,happy,attack,shock}.png
    marisa: true,        // chibi/chibi_marisa_{walk1,walk2,happy,attack,shock,steal,burnt}.png
    cirno: true,         // chibi/chibi_cirno_{cast,bonk,tanned}.png
    patchouli: true,     // chibi/chibi_patchouli_{read,fire,down}.png
    rumia: true,         // chibi/chibi_rumia_{tpose,down}.png
    meiling: true,       // chibi/chibi_meiling_{sleep,kick,down}.png
    sakuya: true,        // chibi/chibi_sakuya_tea.png
    remilia: true        // chibi/chibi_remilia_tea.png
  },
  chibiPopSets: {
    reimu: true, marisa: true, rumia: true, cirno: true, meiling: true,
    patchouli: true, sakuya: true, remilia: true, flandre: true
  },
  atFlyPortraits: {
    ally_reimu: false,   // ally_fly_reimu.webp (未配置時はリアル等身 ally_big_reimu.webp を自動使用!)
    ally_marisa: false,  // ally_fly_marisa.webp
    ally_youmu: false    // ally_fly_youmu.webp
  },
  bigPortraits: {
    ally_reimu: true,    // ally_big_reimu.webp
    ally_marisa: true,   // ally_big_marisa.webp
    rumia: true,         // boss_big_rumia.webp
    cirno: true,         // boss_big_cirno.webp
    meiling: true,       // boss_big_meiling.webp
    patchouli: true,     // boss_big_patchouli.webp
    sakuya: true,        // boss_big_sakuya.webp
    remilia: true,       // boss_big_remilia.webp
    flandre: true        // boss_big_flandre.webp
  },
  extraBgs: {
    scarlet_sky_at: true,      // bg_scarlet_sky_at.jpg
    scarlet_mist_high: true,   // bg_scarlet_mist_high.jpg
    sdm_library: true,         // bg_sdm_library.jpg
    sdm_corridor: true,        // bg_sdm_corridor.jpg
    sdm_balcony: true,         // bg_sdm_balcony.jpg
    cirno_classroom: true,     // bg_cirno_classroom.jpg
    kinki_four_of_a_kind: true // bg_kinki_four_of_a_kind.jpg
  }
};
