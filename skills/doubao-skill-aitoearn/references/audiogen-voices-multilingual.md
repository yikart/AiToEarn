# TTS 2.0 multilingual voices

Complete table from the corresponding Doubao voice catalog section, captured 2026-09-20; source page updated 2026-09-15. Contains 151 voice entries. Names, IDs, language labels, capabilities, and notes retain their source wording. Empty cells mean the source does not specify a value.

Use the exact `voice_type` as `references[].speaker`. Read [voices.md](audiogen-voices.md) for selection and compatibility rules. Catalog inclusion does not prove per-account availability or live Seed Audio acceptance.

The recommended inference modes and streaming restrictions below describe the TTS catalog. They are retained as source metadata, not Seed Audio request fields or independently verified Seed Audio restrictions. The source notes 16 voices limited to one-way streaming; preserve each row's note rather than applying it to every voice.

## 目录

- [阿拉伯语（埃及口音）](#阿拉伯语埃及口音)
- [阿拉伯语](#阿拉伯语)
- [德语](#德语)
- [美式英语](#美式英语)
- [西班牙语](#西班牙语)
- [法语](#法语)
- [印尼语](#印尼语)
- [日语](#日语)
- [韩语](#韩语)
- [马来语](#马来语)
- [墨西哥西语](#墨西哥西语)
- [巴西葡萄牙语](#巴西葡萄牙语)
- [俄语](#俄语)
- [泰语](#泰语)
- [菲律宾语](#菲律宾语)
- [越南语](#越南语)
- [意大利语](#意大利语)

## 阿拉伯语（埃及口音）

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 视频配音,外语音色,阿拉伯语 |Dina |ar_female_dina_uranus_bigtts |阿拉伯语（埃及口音） |QA |情感变化、指令遵循 | |

## 阿拉伯语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|趣味口音,外语音色,阿拉伯语 |Fatma |ar_female_fatma_uranus_bigtts |阿拉伯语 |QA |情感变化、指令遵循 | |
|通用场景,有声阅读,外语音色,阿拉伯语 |Youssef |ar_male_youssef_uranus_bigtts |阿拉伯语 |QA |情感变化、指令遵循 | |

## 德语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|教学场景, 客服场景,外语音色,德语 |Stella |de_female_bv081_uranus_bigtts |德语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景,外语音色,德语 |Sven |de_male_sven_uranus_bigtts |德语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |

## 美式英语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景,有声阅读,美式英语,外语音色 |Rowan |en_male_adam\-imitation_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景,美式英语,外语音色 |Alberto |en_male_alberto_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,美式英语,外语音色 |Alex |en_male_alex_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|视频配音,美式英语,外语音色 |Allison |en_female_allison_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|教学场景, 视频配音,美式英语,外语音色 |Charlotte |en_female_authoritative\-british_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景,有声阅读,美式英语,外语音色 |Margaret |en_female_authoritative\-informative_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|趣味口音,美式英语,外语音色 |Jones |en_male_bill\-jones_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,美式英语,外语音色 |Bill |en_male_bill_jones_corey_uranus_bigtts |美式英语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|通用场景, 视频配音,美式英语,外语音色 |Brad_Pitt |en_male_brad_pitt_p1_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,美式英语,外语音色 |Brittney |en_female_brittney_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|有声阅读, 客服场景,美式英语,外语音色 |Zoe |en_female_brittney_pimintel_uranus_bigtts |美式英语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|通用场景, 视频配音,美式英语,外语音色 |Adrian |en_male_bruce_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|趣味口音,美式英语,外语音色 |Leo |en_male_chandler_p1_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景,美式英语,外语音色 |Bob |en_male_cowboy\-bob_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|趣味口音, 角色扮演,美式英语,外语音色 |John |en_male_cowboy_john_b_uranus_bigtts |美式英语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|通用场景,有声阅读,美式英语,外语音色 |David |en_male_david_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|趣味口音, 角色扮演,美式英语,外语音色 |Orion |en_male_deep\-voice_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|有声阅读,美式英语,外语音色 |Julian |en_male_diyuwenrounan_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|视频配音,美式英语,外语音色 |Harrison |en_male_evil\-guy\-oxley_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|趣味口音,美式英语,外语音色 |Jasper |en_male_excited\-male\-voice_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景,有声阅读, 视频配音,美式英语,外语音色 |Alfred |en_male_father\-christmas_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|教学场景, 视频配音,美式英语,外语音色 |Holly |en_female_female_tutor_ms\-jenny_uranus_bigtts |美式英语 |Context |情感变化、上下文遵循 | |
|通用场景, 教学场景,美式英语,外语音色 |Felix |en_male_fernando\-martinez_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|有声阅读, 角色扮演,美式英语,外语音色 |Godfather |en_male_godfather_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|角色扮演,美式英语,外语音色 |Gollum |en_male_gollum_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,美式英语,外语音色 |Beau |en_male_hades_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|教学场景, 视频配音,美式英语,外语音色 |Hayley |en_female_hayley_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景, 视频配音,美式英语,外语音色 |Jamie |en_male_jamie_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|视频配音,美式英语,外语音色 |Jane |en_female_jane_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 客服场景,美式英语,外语音色 |Jenny |en_female_jenny_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|趣味口音, 角色扮演,美式英语,外语音色 |Blaze |en_male_jidongchuanjiaoshi_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,美式英语,外语音色 |Jimmy |en_male_jimmy_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景,有声阅读, 视频配音,美式英语,外语音色 |Joanne |en_female_joanne_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|趣味口音, 视频配音,美式英语,外语音色 |Joker |en_male_joker_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|视频配音,美式英语,外语音色 |Josh |en_male_josh_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|教学场景, 视频配音,美式英语,外语音色 |Josiah |en_male_josh_coery_uranus_bigtts |美式英语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|教学场景, 视频配音,美式英语,外语音色 |Kevin |en_male_kevin_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|有声阅读,美式英语,外语音色 |Knightley |en_male_knightley_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|角色扮演,美式英语,外语音色 |Lynn |en_female_lana_del_rey_kelley_d_p1_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|客服场景,美式英语,外语音色 |Ivy |en_female_lana_del_rey_parky_s_p1_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景,有声阅读,美式英语,外语音色 |Marcus |en_male_marcus_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|教学场景, 客服场景,美式英语,外语音色 |Mel |en_female_mel_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景,美式英语,外语音色 |Hank |en_male_michael_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|趣味口音, 角色扮演,美式英语,外语音色 |Chip |en_male_michael\-mouse_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景,美式英语,外语音色 |Michael_Kevin |en_male_michael_kevin_uranus_bigtts |美式英语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|趣味口音, 视频配音,美式英语,外语音色 |Rory |en_male_motivational\-coach_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|教学场景,美式英语,外语音色 |Myra |en_female_myra_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|教学场景, 客服场景,美式英语,外语音色 |Sunny |en_female_myra_cmb_uranus_bigtts |美式英语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|通用场景, 视频配音,美式英语,外语音色 |Blair |en_female_nadia_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,美式英语,外语音色 |Natasha |en_female_natasha_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|有声阅读,视频配音,美式英语,外语音色 |Elaine |en_female_pleasant\-female_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|趣味口音,美式英语,外语音色 |Rachel |en_female_rachel_p1_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|有声阅读,美式英语,外语音色 |Ronald |en_male_ronald_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景,美式英语,外语音色 |Russell |en_male_russell_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|客服场景,美式英语,外语音色 |Scarlet |en_female_scarlet_p1_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|趣味口音,美式英语,外语音色 |Sharron |en_female_sharron_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,美式英语,外语音色 |Simba |en_male_simba_p1_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景,美式英语,外语音色 |Skye |en_female_skye_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景,有声阅读,美式英语,外语音色 |Tom |en_male_tom_hiddleston_p1_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,美式英语,外语音色 |Valentino |en_male_valentino_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|视频配音,美式英语,外语音色 |Clark |en_male_valentino_corey_uranus_bigtts |美式英语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|客服场景,美式英语,外语音色 |Megan |en_female_wenrouzhishijieshuonv_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|角色扮演,美式英语,外语音色 |Kayla |en_female_xinwenjieshuonv_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,美式英语,外语音色 |Dylan |en_male_yangguangjieshuonan_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |
|教学场景, 客服场景,美式英语,外语音色 |Zendaya |en_female_zendaya_p1_uranus_bigtts |美式英语 |QA |情感变化、指令遵循 | |

## 西班牙语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 客服场景,外语音色,西班牙语 |Gracie |es_female_bv084_uranus_bigtts |西班牙语 |QA |情感变化、指令遵循 | |
|有声阅读,视频配音,外语音色,西班牙语 |Dani |es_male_dani_uranus_bigtts |西班牙语 |QA |情感变化、指令遵循 | |
|有声阅读,外语音色,西班牙语 |Guillem |es_male_guillem_uranus_bigtts |西班牙语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,西班牙语 |Marisol |es_female_ht_mx_f6_uranus_bigtts |西班牙语 |QA |情感变化、指令遵循 | |

## 法语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 视频配音,外语音色,法语 |Simone |fr_female_fr_bv078_uranus_bigtts |法语 |QA |情感变化、指令遵循 | |
|教学场景, 客服场景,外语音色,法语 |Camille |fr_female_fr_f47_uranus_bigtts |法语 |QA |情感变化、指令遵循 | |
|有声阅读,视频配音,外语音色,法语 |Maurice |fr_male_fr_m29_uranus_bigtts |法语 |QA |情感变化、指令遵循 | |
|通用场景, 客服场景,外语音色,法语 |Usseau |fr_male_usseau_uranus_bigtts |法语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |

## 印尼语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 视频配音,外语音色,印尼语 |Rocco |id_male_bv160_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,印尼语 |Jude |id_male_bv160dialogue_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|有声阅读,视频配音,外语音色,印尼语 |Hugo |id_male_bv160narration_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,印尼语 |Clara |id_female_bv161_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,印尼语 |Sylvia |id_female_bv161dialogue_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,印尼语 |Celeste |id_female_bv161narration_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,印尼语 |Crew |id_female_bv164_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|视频配音,外语音色,印尼语 |Elian |id_male_bv164dialogue_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|有声阅读,视频配音,外语音色,印尼语 |Ronan |id_male_bv164narration_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|视频配音,外语音色,印尼语 |Chloe |id_female_f20_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|通用场景,外语音色,印尼语 |Han |id_male_han_uranus_bigtts |印尼语 |Context |情感变化、指令遵循、上下文遵循 | |
|通用场景, 教学场景,外语音色,印尼语 |Kyle |id_male_m08_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,印尼语 |Phulia |id_female_phulia_uranus_bigtts |印尼语 |QA |情感变化、指令遵循 | |

## 日语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 教学场景,外语音色,日语 |Bonnie |ja_female_bv024_uranus_bigtts |日语 |QA |情感变化、指令遵循 | |
|视频配音, 角色扮演,外语音色,日语 |Poppy |ja_female_bv520_uranus_bigtts |日语 |QA |情感变化、指令遵循 | |
|趣味口音, 角色扮演,外语音色,日语 |Aoi |ja_female_bv521_uranus_bigtts |日语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景, 客服场景,外语音色,日语 |Hana |ja_female_bv522_uranus_bigtts |日语 |QA |情感变化、指令遵循 | |
|趣味口音, 角色扮演,外语音色,日语 |Lily |ja_female_bv523_uranus_bigtts |日语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,日语 |Ken |ja_male_bv524_uranus_bigtts |日语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,日语 |Minimi |ja_female_minimi_uranus_bigtts |日语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|视频配音, 角色扮演,外语音色,日语 |Shirou |ja_female_shirou_uranus_bigtts |日语 |QA |情感变化、指令遵循 | |

## 韩语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 视频配音,外语音色,韩语 |Jay |ko_male_bv545_uranus_bigtts |韩语 |QA |情感变化、指令遵循 | |
|视频配音, 角色扮演,外语音色,韩语 |Momo |ko_female_bv546_uranus_bigtts |韩语 |QA |情感变化、指令遵循 | |
|通用场景, 客服场景,外语音色,韩语 |Minho |ko_male_m03_uranus_bigtts |韩语 |QA |情感变化、指令遵循 | |
|有声阅读, 教学场景, 视频配音,外语音色,韩语 |Shane |ko_male_shane_uranus_bigtts |韩语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |

## 马来语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 教学场景,外语音色,马来语 |Ham |ms_male_ham_uranus_bigtts |马来语 |QA |情感变化、指令遵循 | |
|通用场景, 客服场景,外语音色,马来语 |Naim |ms_male_naim_uranus_bigtts |马来语 |QA |情感变化、指令遵循 | |

## 墨西哥西语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|教学场景, 视频配音,外语音色,墨西哥西语 |Irene |mx_female_bv065_uranus_bigtts |墨西哥西语 |QA |情感变化、指令遵循 | |
|有声阅读,视频配音,外语音色,墨西哥西语 |Diego |mx_male_bv165dialogue_uranus_bigtts |墨西哥西语 |QA |情感变化、指令遵循 | |
|有声阅读,视频配音,外语音色,墨西哥西语 |Marcos |mx_male_bv165narrator_uranus_bigtts |墨西哥西语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,墨西哥西语 |Lucy |mx_female_bv166dialogue_uranus_bigtts |墨西哥西语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,墨西哥西语 |Rosa |mx_female_bv166emotion_uranus_bigtts |墨西哥西语 |QA |情感变化、指令遵循 | |
|有声阅读, 视频配音, 客服场景,外语音色,墨西哥西语 |Freya |mx_female_bv166narrator_uranus_bigtts |墨西哥西语 |QA |情感变化、指令遵循 | |
|通用场景,有声阅读,外语音色,墨西哥西语 |Felipe |mx_male_felipe_uranus_bigtts |墨西哥西语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|教学场景, 视频配音,外语音色,墨西哥西语 |Derek |mx_male_ht_mx_m012_uranus_bigtts |墨西哥西语 |QA |情感变化、指令遵循 | |
|通用场景, 客服场景,外语音色,墨西哥西语 |Leslie |mx_female_leslie_uranus_bigtts |墨西哥西语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,墨西哥西语 |Marcelo |mx_male_marcelo_uranus_bigtts |墨西哥西语 |QA |情感变化、指令遵循 | |

## 巴西葡萄牙语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 客服场景,外语音色,巴西葡萄牙语 |Sam |pt_male_bv172_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|视频配音,外语音色,巴西葡萄牙语 |Walter |pt_male_bv172dialogue_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|教学场景, 视频配音,外语音色,巴西葡萄牙语 |Vincent |pt_male_bv172emotion_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|有声阅读, 角色扮演,外语音色,巴西葡萄牙语 |Miles |pt_male_bv172narrator_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景,外语音色,巴西葡萄牙语 |Diana |pt_female_bv173_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|视频配音, 客服场景,外语音色,巴西葡萄牙语 |Elena |pt_female_bv173dialogue_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景,外语音色,巴西葡萄牙语 |Lola |pt_female_bv173emotion_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|视频配音, 客服场景,外语音色,巴西葡萄牙语 |Emma |pt_female_bv173narrator_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,巴西葡萄牙语 |Sofia |pt_female_bv530_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景,外语音色,巴西葡萄牙语 |Arthur |pt_male_bv531_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|教学场景, 视频配音,外语音色,巴西葡萄牙语 |Mari |pt_female_mari_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |
|通用场景, 教学场景,外语音色,巴西葡萄牙语 |Toby |pt_male_martins_uranus_bigtts |巴西葡萄牙语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
|教学场景, 视频配音,外语音色,巴西葡萄牙语 |Rael |pt_male_rael_uranus_bigtts |巴西葡萄牙语 |QA |情感变化、指令遵循 | |

## 俄语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|有声阅读,视频配音,外语音色,俄语 |Amelia |ru_female_af07_uranus_bigtts |俄语 |QA |情感变化、指令遵循 | |
|有声阅读,视频配音,外语音色,俄语 |Irinae |ru_female_irinae_uranus_bigtts |俄语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,俄语 |Pavel |ru_male_pavel_uranus_bigtts |俄语 |QA |情感变化、指令遵循 | |
|通用场景,外语音色,俄语 |Ksenia |ru_female_sophie_uranus_bigtts |俄语 |QA |情感变化、指令遵循 | |
|趣味口音,外语音色,俄语 |Silas |ru_male_vlad_uranus_bigtts |俄语 |QA |情感变化、指令遵循 | |

## 泰语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|教学场景, 视频配音,外语音色,泰语 |Valeria |th_female_bv568_angry_uranus_bigtts |泰语 |QA |情感变化、指令遵循 | |
|有声阅读,视频配音,外语音色,泰语 |Iris |th_female_bv568_fear_uranus_bigtts |泰语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,泰语 |Zara |th_female_bv568_happy_uranus_bigtts |泰语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,泰语 |Valentina |th_female_bv568_hate_uranus_bigtts |泰语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,泰语 |Mildred |th_female_bv568_neutral_uranus_bigtts |泰语 |QA |情感变化、指令遵循 | |
|视频配音, 客服场景,外语音色,泰语 |Lydia |th_female_bv568_sad_uranus_bigtts |泰语 |QA |情感变化、指令遵循 | |
|有声阅读,视频配音,外语音色,泰语 |Phoebe |th_female_bv568_suprise_uranus_bigtts |泰语 |QA |情感变化、指令遵循 | |

## 菲律宾语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 视频配音,外语音色,菲律宾语 |Annika |tl_female_annika_uranus_bigtts |菲律宾语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,菲律宾语 |Ed |tl_male_ed_uranus_bigtts |菲律宾语 |QA |情感变化、指令遵循 | |
|有声阅读, 视频配音, 客服场景,外语音色,菲律宾语 |Hervie |tl_female_hervie_uranus_bigtts |菲律宾语 |QA |情感变化、指令遵循 | |

## 越南语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 客服场景,外语音色,越南语 |Hong |vi_female_hong_uranus_bigtts |越南语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,越南语 |Ling |vi_female_ling_uranus_bigtts |越南语 |QA |情感变化、指令遵循 | |
|视频配音,外语音色,越南语 |Linh |vi_female_linh_uranus_bigtts |越南语 |QA |情感变化、指令遵循 | |
|视频配音, 客服场景,外语音色,越南语 |Partner |vi_female_partner_uranus_bigtts |越南语 |QA |情感变化、指令遵循 | |
|通用场景,有声阅读, 角色扮演,外语音色,越南语 |Ruan |vi_female_ruan_uranus_bigtts |越南语 |QA |情感变化、指令遵循 | |
|通用场景, 视频配音,外语音色,越南语 |Wu |vi_female_wu_uranus_bigtts |越南语 |QA |情感变化、指令遵循 | |
|通用场景, 客服场景,外语音色,越南语 |Wumg |vi_male_wumg_uranus_bigtts |越南语 |QA |情感变化、指令遵循 | |

## 意大利语

|**场景** |**音色名称** |**voice_type** |**语种/方言** |**推荐推理模式** |**支持能力** |**备注** |
|---|---|---|---|---|---|---|
|通用场景, 教学场景,外语音色,意大利语 |Enzo |it_male_enzo_uranus_bigtts |意大利语 |Context |情感变化、上下文遵循 |仅限单向流使用，不支持双向流，双向流调用会直接报错； |
