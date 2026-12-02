# Added: Adding Rabies Vaccination, Dog Registration, and Public-Order Penalties to Section 8, Item 30 (Issue #100)

2026-10-09. Issue #100 asked for advice on keeping pets. The user decided not to open a new section and to add relevant details to existing items only where there was an official original source and a clear action. Vaccinating a dog against rabies, registering it, leashing it outdoors, and the existing Section 8, Item 30 (dogs must be leashed) concern the same subject. They were consolidated into this item; no separate item was added.

## What changed

- Only words were added at the end of the title: 「。狗还要按时打狂犬病疫苗、办养犬登记」. No original title wording was removed, and the section guide still correctly points to “养狗必须牵绳（第 30 条）”.
- The Animal Epidemic Prevention Law Article 30, paragraph 3, and Article 92 were added to the benefit field after the existing Civil Code material.
- Links to the national laws and regulations database and the original wording of the provisions were added to the sources field.
- The plain-language text was rewritten to add two sentences: “In more serious cases, detention is possible” and “If the dog has not been vaccinated, authorities may order correction and impose a fine.” It remains within 120 Chinese characters.
- The note adds “Specific measures are set by the provincial level; check local dog-management rules.” “What to do after a bite: see Section 13” was made specific: “see Section 13, Item 13 (被狗、猫咬伤)”.
- Cost labels: money 0→low (vaccination and registration cost money); time low→medium (regular vet visits for vaccination, with a one-time commitment at the scale of several hours). The benefit remains large, with money as the measure: the principal issue is civil compensation, which can reach tens of thousands of yuan. The added fine (up to 1,000 yuan, or 1,000 to 5,000 yuan for failure to comply by the deadline) is “medium” under the money threshold; detention for 5 to 10 days is “medium” under the freedom threshold. Neither exceeds the original magnitude.

## Checking the original wording

Both laws were checked through the flk.npc.gov.cn backend API for version details, and the DOCX files were downloaded and checked word for word.

### Animal Epidemic Prevention Law

- Version: search API returned bbbs ff8080817703add2017737395a973e31, promulgated 2021-01-22, effective 2021-05-01, sxx=3 (valid); the 2015-04-24 version has sxx=2 (amended). The last provision in the DOCX reads 「第一百一十三条　本法自2021年5月1日起施行。」
- Link: <https://flk.npc.gov.cn/detail?id=ff8080817703add2017737395a973e31>
- Article 30: 「单位和个人饲养犬只，应当按照规定定期免疫接种狂犬病疫苗，凭动物诊疗机构出具的免疫证明向所在地养犬登记机关申请登记。」「携带犬只出户的，应当按照规定佩戴犬牌并采取系犬绳等措施，防止犬只伤人、疫病传播。」 Paragraph 5: 「饲养犬只防疫管理的具体办法，由省、自治区、直辖市制定。」
- Article 92 (the article number remembered was verified): 「违反本法规定，有下列行为之一的，由县级以上地方人民政府农业农村主管部门责令限期改正，可以处一千元以下罚款；逾期不改正的，处一千元以上五千元以下罚款，由县级以上地方人民政府农业农村主管部门委托动物诊疗机构、无害化处理场所等代为处理，所需费用由违法行为人承担：……（三）对饲养的犬只未按照规定定期进行狂犬病免疫接种的；」
- Note: this law's penalties apply only to failure to vaccinate against rabies. It contains no corresponding penalty for failing to register, or for taking a dog out without a tag or leash, so the item does not say “failure to register is punishable.” The original wording 「代为处理」 does not say what is to be handled; it is quoted without interpretation.

### Public Security Administration Punishments Law

- Version: bbbs ff80818197af9ccc0197b159c38a0408, promulgated 2025-06-27, effective 2026-01-01, sxx=3; the 2012 version has sxx=2. This is the same version cited in Section 9, Item 26.
- Link: <https://flk.npc.gov.cn/detail?id=ff80818197af9ccc0197b159c38a0408>
- Article 89, paragraph 3: 「未对动物采取安全措施，致使动物伤害他人的，处一千元以下罚款；情节较重的，处五日以上十日以下拘留。」
- Paragraphs 1 and 2 of the same article (animals disturbing others and keeping fierce dogs) were not included: paragraph 1 concerns nuisance, which is not the same as leashing; paragraph 2 on fierce dogs is already covered by Civil Code Article 1247, and adding it would make the item unfocused.

## Not included

- Dog-registration fees, vaccine prices, and immunization intervals by locality: no nationally uniform official figures were found, so the note only points readers to local rules. The “tens of yuan” in the cost field applies to the leash and is retained from the original.
- “If the dog is vaccinated, does a person still need shots after a bite?” No official original wording that could be checked verbatim was obtained, so this was not included. All post-bite instructions point to Section 13, Item 13.
- Whether to create a separate item: after consolidation, the item remains eight lines, one per field. The benefit field grew to about 500 Chinese characters, but everything concerns the legal consequences of keeping a dog, so it was not split.
