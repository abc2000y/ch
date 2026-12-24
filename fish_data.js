/* 远海垂钓鱼类资料库
 * 本文件只存放相对固定的鱼类百科资料。
 * 修改鱼类名称、习性、保护状态等内容时，可只编辑本文件。
 */
(function (global) {
  'use strict';
  global.FISH_ENCYCLOPEDIA_DATA = {
    en: {
                fish1: {
                    cnName: 'Chub Mackerel',
                    enName: 'Chub Mackerel (Scomber japonicus)',
                    isProtected: false,
                    protectionStatus: 'Common Commercial Species · Sustainable Harvest',
                    edible: true,
                    edibleDesc: 'Edible, with firm flesh rich in unsaturated fatty acids; great pan-seared or salt-grilled, provided it is fresh and thoroughly cooked.',
                    habit: 'Schools in temperate and subtropical coastal to offshore surface and midwater zones, making seasonal migrations following water temperature and prey.',
                    feature: 'Streamlined spindle-shaped body with wavy blue-green back patterns, a narrow caudal peduncle with finlets, and agile swimming speed.',
                    conservationNote: 'Although not endangered, overfishing juveniles affects coastal food webs; coastal fisheries should follow seasonal closures and mesh-size rules.'
                },
                fish2: {
                    cnName: 'Yellowfin Tuna',
                    enName: 'Yellowfin Tuna (Thunnus albacares)',
                    isProtected: false,
                    protectionStatus: 'International Fishery Management Species · Near Threatened / Monitored',
                    edible: true,
                    edibleDesc: 'Edible and common in pelagic cuisine and sashimi, though large migratory fish call for sustainable sourcing and moderate consumption.',
                    habit: 'Classic open-ocean migratory pelagic fish that prefers warm waters and often schools around dolphins or floating objects.',
                    feature: 'Features a golden-yellow lateral band, elongated bright yellow second dorsal and anal fins, and long pectoral fins for efficient cruising.',
                    conservationNote: 'Offshore fishing should reduce bycatch of non-target species such as sea turtles and sharks, and support traceable, sustainably managed catches.'
                },
                fish3: {
                    cnName: 'Red Coral Bream',
                    enName: 'Coral Breams / Reef Snapper',
                    isProtected: true,
                    protectionStatus: 'Coral Reef Sensitive Species · Priority Protection Recommended',
                    edible: false,
                    edibleDesc: 'Not recommended for eating due to potential ciguatera toxin bioaccumulation and the fragility of coral reef ecosystems.',
                    habit: 'Mostly inhabits tropical and subtropical coral reefs, rocky crevices, and clear shallow waters with high dependence on reef habitats.',
                    feature: 'Bright reddish-orange coloration blends with reef surroundings, helping evade predators while serving as an indicator of coral reef health.',
                    conservationNote: 'Reef fishes grow slowly with limited reproductive rates. Protecting coral reefs and reef-dwelling fish safeguards the biodiversity of marine "rainforests."'
                },
                fish4: {
                    cnName: 'Blue Marlin',
                    enName: 'Blue Marlin (Makaira nigricans)',
                    isProtected: true,
                    protectionStatus: 'Monitored Under International Conventions · Ecological Conservation Species',
                    edible: false,
                    edibleDesc: 'Not recommended as routine food fish, as large marlin sit at the top of the marine food web and carry heavy-metal bioaccumulation risks.',
                    habit: 'Ranges across wide tropical and temperate open ocean surface waters on long transoceanic migrations as a key apex predator.',
                    feature: 'Elongated spear-like snout, tall sail-like dorsal fin, deep cobalt-blue back with silver belly, and strong bursts of speed.',
                    conservationNote: 'Sharp declines in apex predators can disrupt midwater fish communities; reducing bycatch and illegal fishing is vital to open-ocean stability.'
                },
                fish5: {
                    cnName: 'Deep Sea Cuttlefish',
                    enName: 'Cuttlefish (Sepiida)',
                    isProtected: false,
                    protectionStatus: 'Common Cephalopod · Focus on Habitat Protection',
                    edible: true,
                    edibleDesc: 'Edible seafood; clean the ink sac and internal shell properly before cooking, and cook thoroughly.',
                    habit: 'Mostly lives over sandy or seagrass coastal bottoms, skilled at camouflage and color change, and releases ink to escape predators.',
                    feature: 'Has an internal calcareous shell, ten arms, keen eyesight, and the ability to rapidly shift body color and skin texture.',
                    conservationNote: 'Degradation of seagrass beds and shallow spawning grounds directly affects cephalopod reproduction; protecting coastal seagrass protects their "nursery."'
                },
                fish6: {
                    cnName: 'Golden Arowana Rare Species',
                    enName: 'Arowana / Protected Rare Species',
                    isProtected: true,
                    protectionStatus: 'Highly Protected Rare Species · Illegal Fishing Strictly Prohibited',
                    edible: false,
                    edibleDesc: 'Not for consumption; catching, trading, or eating protected rare aquatic wildlife is strictly prohibited.',
                    habit: 'Mostly restricted to specific protected basins or waters requiring clean habitats and stable water quality, with scarce wild populations.',
                    feature: 'Sleek, commanding posture with metallic gleaming scales, prominent barbels, and distinctive fins, carrying high scientific and ecological value.',
                    conservationNote: 'Once a rare species goes extinct in the wild, it cannot be reversed. Refusing illegal capture and trade of rare wildlife is everyone\'s responsibility.'
                },
                fish7: {
                    cnName: 'Butterflyfish',
                    enName: 'Butterflyfish (Chaetodontidae)',
                    isProtected: true,
                    protectionStatus: 'Coral Reef Indicator Species · Ecological Conservation Species',
                    edible: false,
                    edibleDesc: 'Not recommended for eating; mostly ornamental and ecological indicator fish with low culinary value and harm to reef ecosystems if harvested.',
                    habit: 'Often swims in pairs or small groups in shallow tropical coral reefs, feeding on coral polyps or small invertebrates.',
                    feature: 'Laterally compressed disc-like or oval body with bright colors, often featuring eyespots or stripes that confuse predators attacking the tail.',
                    conservationNote: 'Butterflyfish are closely tied to living corals; coral bleaching and reef loss strip away their homes, requiring shared care to protect reefs.'
                },
                fish8: {
                    cnName: 'Bluespotted Ribbontail Ray',
                    enName: 'Bluespotted Ribbontail Ray (Taeniura lymma)',
                    isProtected: true,
                    protectionStatus: 'Cartilaginous Fish Conservation Focus · Handle with Care',
                    edible: false,
                    edibleDesc: 'Not recommended for harvest or eating; rays have long reproductive cycles, low juvenile survival, and defensive tail spines.',
                    habit: 'Prefers tropical coral reef edges, sandy bottoms, and rock caves, often resting on sand or in sheltered spots by day.',
                    feature: 'Oval disc with an olive-green or yellowish-brown base scattered with bright blue spots, and a long tail marked with blue stripes.',
                    conservationNote: 'Cartilaginous fish like sharks and rays are sensitive to habitat change and overfishing; respect wildlife and avoid disturbance or capture.'
                },
                fish9: {
                    cnName: 'Great White Shark',
                    enName: 'Carcharodon carcharias',
                    isProtected: true,
                    protectionStatus: 'Monitored Under International Conventions · Ecological Conservation Species',
                    edible: false,
                    edibleDesc: 'Not recommended as routine food fish; apex marine predators carry heavy-metal bioaccumulation risks and require caution.',
                    habit: 'Mainly inhabits temperate and subtropical coastal waters worldwide with strong migratory ability, making long transoceanic migrations following seasons and temperatures (around 10–24°C), commonly seen off the US East and West Coasts, South Africa, Australia, and New Zealand; as an apex predator, it helps maintain ocean ecosystem health and balance by regulating marine mammal and fish populations.',
                    feature: 'Torpedo-shaped muscular body with a powerful crescent caudal fin capable of short bursts up to about 56 km/h (35 mph), countershaded dark grey/blue-grey/brownish-grey above and pure white below for camouflage, rows of large serrated triangular teeth that replace forward when lost, and electroreceptive ampullae of Lorenzini on the snout to sense faint bioelectric fields.',
                    conservationNote: 'Due to slow growth, late sexual maturity (around 26 years for males and 33 years for females), and human overfishing and bycatch, the great white shark is listed as Vulnerable by the IUCN and protected under international conventions.'
                },
                fish10: {
                    cnName: 'Giant Oarfish',
                    enName: 'Giant Oarfish (Regalecus glesne)',
                    isProtected: true,
                    protectionStatus: 'Rare Deep-Sea Species · Science & Conservation Priority',
                    edible: false,
                    edibleDesc: 'Not recommended for eating; deep-sea specimens are rare with watery flesh and poor palatability, best prioritized for research and conservation.',
                    habit: 'Usually inhabits deeper pelagic waters with elusive habits, occasionally surfacing near shore due to currents or health issues.',
                    feature: 'Extremely long ribbon-like body with a bright red elongated head-ray crest and silvery skin marked with dark patterns.',
                    conservationNote: 'Human knowledge of the deep sea remains limited; every recorded deep-sea fish is a precious natural archive worth careful protection.'
                },
                fish11: {
                    cnName: 'Pennant Coralfish',
                    enName: 'Heniochus acuminatus',
                    isProtected: false,
                    protectionStatus: 'Least Concern',
                    edible: false,
                    edibleDesc: 'Non-toxic and theoretically edible, yet practically of no culinary value and almost never eaten as a food fish.',
                    habit: 'Widely distributed across tropical coral reefs from the Indian Ocean to the Pacific, including the Red Sea, East Africa, southern Japan, Australia\'s Great Barrier Reef, and waters around the South China Sea and Taiwan; juveniles usually live solitarily in shallow coral reefs or lagoons, sometimes acting as "cleaner fish" removing parasites from larger fish, while adults mostly inhabit outer coral reef slopes at depths of 15 to 75 meters and often swim in schools in midwater.',
                    feature: 'Often called a pennant bannerfish or false moorish idol in the aquarium hobby, it is a highly ornamental tropical marine butterflyfish species growing up to about 25 cm in length.',
                    conservationNote: 'Protect tropical coral reefs and avoid unnecessary capture or habitat disturbance so reef fish and their habitats stay healthy.'
                },
                fish12: {
                    cnName: 'Ocean Whale Shark',
                    enName: 'Whale Shark (Rhincodon typus)',
                    isProtected: true,
                    protectionStatus: 'Nationally and Internationally Protected Endangered Species · Fishing Strictly Prohibited',
                    edible: false,
                    edibleDesc: 'Not for consumption; a rare and endangered large marine species that should be prioritized for protection.',
                    habit: 'Lives in tropical and warm temperate seas, feeding on plankton and small fish and shrimp with a relatively gentle nature.',
                    feature: 'Massive body covered in pale checkerboard spots and crossbars, with a distinctly broad, flat head and prominent gill slits.',
                    conservationNote: 'Whale sharks face threats such as vessel strikes, bycatch, and habitat disturbance; joint protection across society is needed so they can swim freely for a long time to come.'
                }
            },
    zh: {
                fish1: {
                    cnName: '银鲭鱼',
                    enName: 'Chub Mackerel (Scomber japonicus)',
                    isProtected: false,
                    protectionStatus: '常规经济鱼类 · 合理捕捞',
                    edible: true,
                    edibleDesc: '可食用，肉质紧实、富含不饱和脂肪酸，适合香煎或盐烤，需注意新鲜度与充分熟制。',
                    habit: '喜集群生活于温带与亚热带近海及外海表层至中层，随水温与饵料生物做季节性洄游。',
                    feature: '纺锤形流线型鱼体，背部呈蓝绿带波纹斑，尾柄细小且具小鳍，游速敏捷。',
                    conservationNote: '虽非濒危物种，但过度捕捞幼鱼会影响近海食物链，沿岸渔场需遵守休渔与网目规范。'
                },
                fish2: {
                    cnName: '黄鳍金枪鱼',
                    enName: 'Yellowfin Tuna (Thunnus albacares)',
                    isProtected: false,
                    protectionStatus: '国际渔业管理物种 · 近危/受关注',
                    edible: true,
                    edibleDesc: '可食用，常见远洋食用鱼与刺身食材，但大型洄游鱼类需关注可持续来源与适度食用。',
                    habit: '典型的远洋洄游性大洋鱼类，偏好温暖海水，常跟随海豚或漂浮物群集活动。',
                    feature: '体侧具金黄色纵带，第二背鳍与臀鳍拉长呈亮黄色，胸鳍较长，具备高效巡航能力。',
                    conservationNote: '远洋捕捞需减少对海龟、鲨鱼等非目标物种的误捕，支持可追溯与可持续管理的渔获。'
                },
                fish3: {
                    cnName: '红珊瑚鲷',
                    enName: 'Coral Breams / Reef Snapper',
                    isProtected: true,
                    protectionStatus: '珊瑚礁敏感物种 · 建议重点保护',
                    edible: false,
                    edibleDesc: '不建议食用，部分珊瑚礁鱼类存在雪卡毒素富集风险，且珊瑚礁生态极为脆弱。',
                    habit: '多栖息于热带与亚热带珊瑚礁、岩礁缝隙及浅海清澈水体，对礁区环境依赖度高。',
                    feature: '体色鲜艳偏红橙，与珊瑚环境相融，既能躲避天敌，也是珊瑚礁健康的重要指示种。',
                    conservationNote: '珊瑚礁鱼类生长较慢、繁殖率受限。保护珊瑚礁与礁栖鱼类，就是守护海洋“热带雨林”的生物多样性。'
                },
                fish4: {
                    cnName: '蓝枪旗鱼',
                    enName: 'Blue Marlin (Makaira nigricans)',
                    isProtected: true,
                    protectionStatus: '受国际公约关注 · 生态保护物种',
                    edible: false,
                    edibleDesc: '不建议作为日常食用鱼捕捞，大型旗鱼处于海洋顶级掠食层，且存在重金属富集风险。',
                    habit: '生活在热带与温带广阔大洋上层，长距离跨洋洄游，是维持大洋生态系统平衡的关键顶级捕食者。',
                    feature: '吻部延长成枪状，背鳍高耸如帆，体背深钴蓝、腹部银白，爆发力极强。',
                    conservationNote: '顶级掠食者一旦锐减，会导致中上层鱼类失衡。减少误捕与非法猎杀，对维持公海生态稳定至关重要。'
                },
                fish5: {
                    cnName: '深海乌贼',
                    enName: 'Cuttlefish (Sepiida)',
                    isProtected: false,
                    protectionStatus: '常见头足类 · 注重栖息地保护',
                    edible: true,
                    edibleDesc: '可食用，常见海产食材，烹饪前需妥善处理墨囊与内壳，并充分加热熟制。',
                    habit: '多生活于近海沙质或海草床底质海域，擅长伪装变色，遇敌时会喷出墨汁掩护逃生。',
                    feature: '拥有石灰质内壳、十条腕足与敏锐视觉，能在瞬间改变体色与皮肤纹理。',
                    conservationNote: '海草床与浅海产卵场退化会直接影响头足类繁殖，保护近海海草床就是保护它们的“育幼室”。'
                },
                fish6: {
                    cnName: '金龙鱼珍稀种',
                    enName: 'Arowana / Protected Rare Species',
                    isProtected: true,
                    protectionStatus: '高度受保护珍稀物种 · 严禁非法捕捞',
                    edible: false,
                    edibleDesc: '不可食用，严禁捕捉、交易或食用受保护珍稀水生野生动物。',
                    habit: '多分布于特定受限流域或珍稀保护水域，对水质与自然栖息环境要求极高，野外种群稀少。',
                    feature: '体态修长威仪，鳞片具强烈金属光泽，胡须与鳍条辨识度极高，具有很高的科研与生态价值。',
                    conservationNote: '珍稀物种一旦野外灭绝便不可逆转。拒绝非法捕捉与买卖珍稀野生动物，是每个人的责任。'
                },
                fish7: {
                    cnName: '蝴蝶鱼',
                    enName: 'Butterflyfish (Chaetodontidae)',
                    isProtected: true,
                    protectionStatus: '珊瑚礁指示物种 · 生态保护种',
                    edible: false,
                    edibleDesc: '不建议食用，多为珊瑚礁观赏与生态指示鱼类，食用价值低且破坏礁区生态。',
                    habit: '常成对或小群活动于热带珊瑚礁浅水区，啄食珊瑚虫或小型无脊椎动物。',
                    feature: '身体侧扁呈盘状或卵圆形，体色明亮并常具眼斑或条纹，能迷惑掠食者攻击尾部。',
                    conservationNote: '蝶鱼与活珊瑚紧密共生，珊瑚白化与退化会让它们失去家园，守护碧海珊瑚需要大家共同关注。'
                },
                fish8: {
                    cnName: '蓝点魟鱼',
                    enName: 'Bluespotted Ribbontail Ray (Taeniura lymma)',
                    isProtected: true,
                    protectionStatus: '软骨鱼类保护关注 · 谨慎对待',
                    edible: false,
                    edibleDesc: '不建议捕捞食用，魟鱼繁殖周期长、幼体成活率低，且尾部可能带有防御性刺棘。',
                    habit: '偏好热带珊瑚礁边缘、砂质底部与礁石洞穴，白天常伏于沙底或隐蔽处休息。',
                    feature: '体盘呈椭圆形，橄榄绿或黄褐底色上散布亮蓝色斑点，尾部长而具蓝纹。',
                    conservationNote: '鲨鱼与魟鱼等软骨鱼类对栖息地变化与过度捕捞极为敏感，尊重自然生灵、避免惊扰与捕捉。'
                },
                fish9: {
                    cnName: '大白鲨',
                    enName: 'Carcharodon carcharias',
                    isProtected: true,
                    protectionStatus: '受国际公约关注 · 生态保护物种',
                    edible: false,
                    edibleDesc: '不建议作为日常食用鱼捕捞（大型掠食者处于海洋顶级掠食层，重金属富集风险需谨慎）。',
                    habit: '主要分布在世界各地的温带和亚热带沿海水域，具有极强的迁徙能力，常随季节变化和水温（偏爱约 10–24°C 的水温）进行跨洋长距离洄游，在美国东西海岸、南非、澳大利亚及新西兰周边海域较为常见；作为食物链顶端的掠食者，大白鲨通过控制海洋哺乳动物和鱼类的种群数量，维持着整个海洋生态系统的健康与稳定。',
                    feature: '背部呈深灰、蓝灰或褐灰色，腹部为纯白色，这种“反荫蔽”保护色有助于它们在海中隐藏行踪；身体呈粗壮的鱼雷状，配有强大的新月形尾鳍，游动速度极快，短距离冲刺时速可达 56 公里（约 35 英里）左右；口腔内排列着多排三角形、边缘带粗锯齿的锋利牙齿，牙齿一旦脱落，后排牙齿会自动向前替补；除出色的视力和嗅觉外，吻部布满了名为“劳伦氏壶腹”的电感受器，能探测到猎物肌肉收缩时发出的微弱生物电场。',
                    conservationNote: '由于生长缓慢、性成熟晚（雄性约需 26 年，雌性约需 33 年）以及人类过度捕捞和误捕的影响，大白鲨目前被世界自然保护联盟（IUCN）列为易危（Vulnerable）物种，受到多项国际公约的保护。'
                },
                fish10: {
                    cnName: '深海皇带鱼',
                    enName: 'Giant Oarfish (Regalecus glesne)',
                    isProtected: true,
                    protectionStatus: '珍稀深海物种 · 科普保护重点',
                    edible: false,
                    edibleDesc: '不建议食用，深海鱼类样本稀少且肉质水分高、口感不佳，重点在于科研与生态保护。',
                    habit: '通常栖息在较深海层中上水体，行踪隐秘，偶因海流或健康状况浮至近海表层。',
                    feature: '鱼体极其修长如带状，头顶具鲜红延长鳍条如冠，银色体表带有暗色斑纹，形态奇特。',
                    conservationNote: '人类对深海世界的了解仍十分有限，每一尾被记录的深海鱼类都是珍贵的自然档案，值得倍加爱护。'
                },
                fish11: {
                    cnName: '白吻双带立旗鲷',
                    enName: 'Heniochus acuminatus',
                    isProtected: false,
                    protectionStatus: '无危',
                    edible: false,
                    edibleDesc: '无毒性、可食用，但基本没有食用价值，几乎没有人拿它当食用鱼。',
                    habit: '广泛分布于印度洋至太平洋的热带珊瑚礁海域，包括红海、东非、日本南部、澳大利亚大堡礁及中国南海、台湾周边海域；幼鱼通常独居，常在浅水区的珊瑚礁或泻湖中活动，有时会充当“清洁鱼”帮大鱼清理体表寄生虫；成鱼则多栖息于水深 15 至 75 米的珊瑚礁外坡，喜欢成群结队在水中层游动，体长最大可达 25 厘米左右。',
                    feature: '在水族圈常被称为关刀鱼或假神仙鱼，是一种极具观赏价值的蝴蝶鱼科热带海水鱼。',
                    conservationNote: '爱护热带珊瑚礁栖息地，减少不必要的捕捉与环境干扰，守护礁区生态健康。'
                },
                fish12: {
                    cnName: '大洋鲸鲨',
                    enName: 'Whale Shark (Rhincodon typus)',
                    isProtected: true,
                    protectionStatus: '国家与国际重点保护濒危物种 · 严禁捕捞',
                    edible: false,
                    edibleDesc: '不可食用，属于珍稀濒危大型海洋生物，应当重点保护。',
                    habit: '生活于热带与暖温带海域，以浮游生物与小型鱼虾为食，性情相对温顺。',
                    feature: '体型硕大，体表布满浅色棋盘状斑点与横纹，宽扁头部与鳃裂特征明显。',
                    conservationNote: '鲸鲨面临船撞、误捕与栖息地干扰等威胁，全社会共同守护才可让它们长久遨游。'
                }
            }
  };
})(window);
