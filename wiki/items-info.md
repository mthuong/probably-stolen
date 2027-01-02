# Thông tin hiện trong tooltip

Mỗi vật phẩm trong `icons.md` phải có đúng một dòng ở đây. Số liệu theo wikily.gg, giá gốc tính bằng cr. Dấu `-` là wiki không ghi.
"Tên Việt" là tên hiện nhỏ bên dưới tên tiếng Anh, chỉ một tên, `-` là game để nguyên tiếng Anh hoặc chưa biết tên Việt. "Nhóm" là mục của món trên trang Vật phẩm, phải nằm trong `ITEM_GROUPS` của `tools/build.py`. "Tên khác" là các cách gọi trong bài viết, ngăn cách bằng dấu phẩy, phân biệt chữ hoa. Trang tự gắn hình và tooltip vào tên tiếng Anh và các tên này.

| File | Tên Việt | Nhóm | Tên khác | Giá | Cỡ ô | Công dụng | Bán ở | Hàng cấm |
|---|---|---|---|---|---|---|---|---|
| 1-8x-variable-scope | - | Súng | - | 100 | 3x1 | Mod gắn ray, chính xác +40%, khó cầm hơn. Không hợp Liberator, Nestfire Compact, Ironcraft 10 | Security Requisition Officer, Upper Level Citizen, Retired Gunsmith | không |
| 10mm-ammunition | - | Đạn và nguyên liệu làm đạn | - | 30 | 1x1 | Đạn 10mm thường, 1 nắm 30 lần dùng | Mercenary, Lower Level Gunsmith, Security Requisition Officer, Upper Level Citizen, Lower Level Citizen, Old Scav | có |
| 10mm-ammunition-ap | - | Đạn và nguyên liệu làm đạn | - | 36 | 1x1 | Đạn 10mm xuyên giáp, 1 nắm 36 lần dùng | Mercenary, Security Requisition Officer, Upper Level Citizen, Old Scav, Officer Lun | có |
| 10mm-magazine | - | Súng | - | 30 | 1x2 | Băng đạn 10mm, chứa 9 viên | Security Requisition Officer, Mercenary, Upper Level Citizen, Retired Gunsmith | không |
| 10mm-projectiles | - | Đạn và nguyên liệu làm đạn | - | 80 | 2x2 | Đầu đạn 10mm thường, để nạp đạn | Retired Gunsmith | không |
| 10mm-projectiles-ap | - | Đạn và nguyên liệu làm đạn | 10mm AP Projectiles | 140 | 2x2 | Đầu đạn 10mm AP, 1 nắm 20 lần dùng | Retired Gunsmith | có |
| 10mm-projectiles-non-lethal | - | Đạn và nguyên liệu làm đạn | 10mm Non-Lethal Projectiles | 20 | 2x2 | Đầu đạn 10mm không sát thương, để nạp đạn | Retired Gunsmith | không |
| 12-gauge-ammunition | - | Đạn và nguyên liệu làm đạn | - | 40 | 1x2 | Đạn 12 gauge cho Rampart và Double Barrel, 40 lần dùng | Security Requisition Officer, Mercenary, Upper Level Citizen | có |
| 12-gauge-hulls | - | Đạn và nguyên liệu làm đạn | - | 120 | 4x3 | Vỏ đạn 12 gauge, mỗi viên tốn 1 | Retired Gunsmith | không |
| 12-gauge-projectiles | - | Đạn và nguyên liệu làm đạn | - | 80 | 2x2 | Đạn chì 12 gauge, để nạp đạn | Retired Gunsmith | không |
| 12-gauge-projectiles-flechettes | - | Đạn và nguyên liệu làm đạn | 12 Gauge Flechettes | 130 | 2x2 | Phi tiêu thép 12 gauge xuyên giáp, để nạp đạn | Retired Gunsmith | có |
| 12-gauge-projectiles-non-lethal | - | Đạn và nguyên liệu làm đạn | 12 Gauge Non-Lethal Projectiles | 30 | 2x2 | Đạn cao su 12 gauge, để nạp đạn | Retired Gunsmith | không |
| 22-magazine | - | Súng | - | 15 | 1x2 | Băng đạn .22, chứa 12 viên | Lower Level Citizen | không |
| 22-sr-ammunition | - | Đạn và nguyên liệu làm đạn | - | 20 | 1x1 | Đạn .22 SR thường, 1 nắm 20 lần dùng | Lower Level Gunsmith, Lower Level Citizen | có |
| 22-sr-ammunition-ap | - | Đạn và nguyên liệu làm đạn | - | 26 | 1x1 | Đạn .22 SR xuyên giáp, 1 nắm 26 lần dùng | Lower Level Citizen | có |
| 22-sr-ammunition-non-lethal | - | Đạn và nguyên liệu làm đạn | - | 14 | 1x1 | Đạn .22 SR đầu cao su, không gây chết, 14 lần dùng | Lower Level Citizen | không |
| 22-sr-projectiles | - | Đạn và nguyên liệu làm đạn | - | 40 | 2x2 | Đầu đạn .22 SR thường, để nạp đạn ở Ammo Reloading Press | Retired Gunsmith | không |
| 22-sr-projectiles-ap | - | Đạn và nguyên liệu làm đạn | .22 SR AP Projectiles | 100 | 2x2 | Đầu đạn .22 SR xuyên giáp, để nạp đạn | Retired Gunsmith | có |
| 22-sr-projectiles-non-lethal | - | Đạn và nguyên liệu làm đạn | - | 10 | 2x2 | Đầu đạn .22 SR không sát thương, 1 nắm 20 lần dùng | Retired Gunsmith | không |
| 25mm-cartridge-case | - | Đạn và nguyên liệu làm đạn | - | 13 | 1x3 | Vỏ cho 1 quả 25mm Grenade, ráp ở Ammo Reloading Press | Retired Gunsmith | không |
| 25mm-projectile-ap | - | Đạn và nguyên liệu làm đạn | - | 29 | 1x1 | Đầu đạn 25mm xuyên giáp | Retired Gunsmith | có |
| 25mm-projectile-high-explosive | - | Đạn và nguyên liệu làm đạn | - | 31 | 1x1 | Đầu đạn 25mm nổ mạnh | Retired Gunsmith | có |
| 25mm-projectile-high-explosive-airburst | - | Đạn và nguyên liệu làm đạn | - | 43 | 1x1 | Đầu đạn 25mm nổ trên không | Retired Gunsmith, Dr. Jackson | có |
| 25mm-projectile-less-than-lethal | - | Đạn và nguyên liệu làm đạn | - | 13 | 1x1 | Đầu đạn 25mm ít sát thương | Retired Gunsmith | không |
| 3d-printer | Máy In 3D | Máy | Máy in 3D, Máy In 3D | 350 | 3x3 | In đồ theo chip qua đêm, 8 kJ mỗi đêm. Đồ kim loại cần Metal Printer Module | Retired Gunsmith, Dr. Jackson | không |
| 3d-printer-chip-ammo | - | Kim loại, phế liệu, đồ in 3D | 3D Printer Chip, Chip cam | - | - | Chip in đầu đạn, vỏ đạn, hạt nổ, dùng mãi. Giá tùy loại: 150–400 cr | Retired Gunsmith, Dr. Jackson | - |
| 3d-printer-chip-gun | - | Kim loại, phế liệu, đồ in 3D | Ironcraft 10 Frame 3D Printer Chip, Nestfire Compact Frame 3D Printer Chip, Stinger SMG Frame 3D Printer Chip, Decker Heavy SMG Frame 3D Printer Chip, Gun Part 3D Printer Chip, Double Barrel Shotgun 3D Printer Chip, Chip Máy In 3D Khung Súng Ironcraft 10, Chip khung súng, chip khung súng | - | 1x1 | Chip in khung súng hoặc Gun Parts, dùng mãi. Giá tùy loại: 250–600 cr | Retired Gunsmith | không |
| 3d-printer-chip-knife | - | Kim loại, phế liệu, đồ in 3D | Chip xanh lõi lam | - | 1x1 | Chip in dao và rìu, dùng mãi. Giá tùy loại: 150–480 cr | Retired Gunsmith | không |
| 3d-printer-chip-mod | - | Kim loại, phế liệu, đồ in 3D | Chip xanh lõi đỏ | - | 1x1 | Chip in mod súng, băng đạn và chai nước nhỏ, dùng mãi. Giá tùy loại: 100–500 cr | Retired Gunsmith | không |
| 3d-printer-chip-x3-wine-bottle | - | Kim loại, phế liệu, đồ in 3D | x3 Wine Bottle | 60 | 1x1 | In 3 Wine Bottle từ 1 Glass Cullet, 1 đêm | Dr. Jackson | không |
| 3d-printing-filament | Nhựa In 3D | Kim loại, phế liệu, đồ in 3D | Nhựa In 3D | 12 | 2x2 | Nhựa cho máy in 3D | Junker, Revolution Raider, Retired Gunsmith | không |
| advanced-chemistry-manual | - | Hóa chất và thuốc | - | 100 | 2x3 | Công thức Charcoal, Saltpeter và Gunpowder | Dr. Jackson | không |
| advanced-turbo-booster | - | Điện và tăng tốc | Advanced Turbo | 300 | 3x2 | Làm xong ngay 1 chu kỳ máy, cứ 3 đêm dùng được 1 lần, không mất. Sạc 5 kJ mỗi đêm | Thief, Rare Merchant, Revolution Raider | không |
| agewell | - | Máy | - | 350 | 3x3 | Rượu đặt trong máy được ủ thêm 1 ngày mỗi đêm, 24 kJ | Dr. Jackson | không |
| ammo-reloading-press | Máy Nạp Đạn | Máy | Máy Nạp Đạn, Máy ép đạn, máy nạp đạn | 150 | 3x4 | Ép đạn qua đêm, 6 kJ. Làm sạch được vỏ đã bắn | Retired Gunsmith | không |
| animal-cage | Lồng nuôi | Máy | Lồng nuôi | 250 | 4x3 | Nuôi chuột trong lưới 10x3, không tốn điện | Retired Rat Rancher | - |
| animal-feces | Phân Động Vật | Trồng trọt và chăn nuôi | Phân Động Vật | 0 | 1x1 | Phân của chuột từ 600 g đến dưới 1 kg. Tan ra 20 ml Organic Waste và 8 ml Microbes. Không bán được | - | không |
| animal-feces-large | - | Trồng trọt và chăn nuôi | - | 0 | 2x1 | Phân của chuột từ 1 kg. Tan ra 40 ml Organic Waste và 16 ml Microbes. Không bán được | - | không |
| animal-feces-small | Phân Động Vật (Bãi Nhỏ) | Trồng trọt và chăn nuôi | Phân Động Vật (Bãi Nhỏ) | 0 | 1x1 | Phân của chuột dưới 600 g. Tan ra 10 ml Organic Waste và 4 ml Microbes. Không bán được | - | không |
| aquascan | - | Nước | - | 200 | 2x3 | Đo độ sạch và tạp chất của nước, dùng mãi | Retired Farmer, Thief, Dr. Jackson | không |
| armed-plastic-explosive | - | Giấy tờ, quest, đồ đặc biệt | - | - | 3x3 | Bom Lou cài trong cửa hàng, hẹn nổ lúc nửa đêm | - | - |
| attachable-extended-barrel | Nòng nối dài | Súng | nòng nối dài | 60 | 2x1 | Nòng nối dài, tăng tốc độ đạn và độ chính xác. Không hợp Rampart, Double Barrel | - | không |
| auto-butcher | Máy Mổ Thịt Tự Động | Máy | Máy Mổ Thịt Tự Động | 400 | - | Tự mổ chuột trong lồng hoặc cá trong bể mỗi đêm. Khay ra 10x10, đầy thì mất thịt. Không tốn điện | Dr. Jackson, Retired Rat Rancher, Retired Aquafarmer | - |
| backpack-small | - | Kho chứa | - | 300 | 3x4 | Ba lô nhỏ, chứa 6×6 ô | Dr. Jackson | không |
| bag-of-blue-blood | Túi máu màu xanh | Hóa chất và thuốc | Túi máu xanh, túi máu màu xanh | 250 | 2x3 | Gel sinh học tiêm vào để tan cục máu, không phải máu thật. Bán cho khách mua đồ y tế và đồ xa xỉ | Upper Level Citizen, Revolution Raider | không |
| blender | - | Máy | - | 200 | 3x3 | Xay nguyên liệu, mất 35% lượng. Gắn 1–4 Chemical Equipment Module còn mất 20/10/5/0% | Retired Chemist | không |
| blood-bag | Túi máu màu đỏ | Hóa chất và thuốc | Túi máu đỏ, túi máu màu đỏ | 33 | 2x3 | Túi máu truyền 500 ml. Bán cho khách mua đồ y tế | Pale Scav, Thief | không |
| bloomberry | - | Trồng trọt và chăn nuôi | - | 14 | 2x2 | Quả làm rượu, 150 kcal | Hydroponic Farmer, Retired Winemaker | không |
| bloomberry-seed | Hạt BloomBerry | Trồng trọt và chăn nuôi | Hạt BloomBerry | 40 | 1x1 | Cây lâu năm, 50% trả lại 1 hạt mỗi lần thu hoạch | Retired Farmer, Scavenger | không |
| blue-labeler | Máy dán nhãn xanh | Dụng cụ | Máy dán nhãn xanh | 50 | 2x3 | Đổi tên món bạn sở hữu, cất trong Hồ sơ được | Dr. Jackson, Retired Rat Rancher | không |
| bottle-of-acidic-solution | - | Hóa chất và thuốc | Acidic Solution | 3 | 1x2 | Chai axit 250 ml, làm vón Protein để lọc bỏ và trung hòa bazơ | - | - |
| bottle-of-catalytic-culture | Nuôi Cấy Xúc Tác | Hóa chất và thuốc | Catalytic Culture, Nuôi Cấy Xúc Tác | 3 | 1x2 | Men xúc tác 250 ml để làm Saltpeter, không mất đi. Nhiệt từ 70 °C, chlorine và đèn UV làm chết men | - | không |
| bottle-of-lipobond-agent | - | Hóa chất và thuốc | Lipobond Agent | 1 | 1x1 | Chai 150 ml làm vón dầu mỡ để lọc bỏ. Bay hơi từ 55 °C | - | - |
| bottle-of-reducing-agent | Chất Khử | Hóa chất và thuốc | Reducing Agent, Chất Khử | 3 | 1x2 | Chai 250 ml, nguyên liệu làm Nomore | - | không |
| bottle-of-saltpeter | Diêm Tiêu | Hóa chất và thuốc | Saltpeter, Diêm Tiêu | 1 | 1x1 | Chai 150 ml, nguyên liệu chính của thuốc súng. Lấy từ Chemical Supplies (Restricted) | - | không |
| bottle-of-sulfur | Lưu huỳnh | Hóa chất và thuốc | Lưu huỳnh | 3 | 1x2 | Chai 250 ml, nguyên liệu thuốc súng. Lấy từ Chemical Supplies (Common) | - | không |
| bottle-of-water-large | Chai Nước Ngọt (Lớn) | Nước | Chai Nước Ngọt (Lớn) | 9 | 2x4 | Chai 2 L | Spacer, Lower Level Citizen, Corporate Representative, Water Stockpiler, Supplier, Supply Runner, Ice Miner, Water Trader, Georgio, Scav, Sick Scav, Thirsty Spacer | không |
| bottle-of-water-small | - | Nước | - | 4 | 1x3 | Chai nước cỡ nhỏ | Scav, Spacer, Thirsty Spacer | không |
| bottle-printer | - | Máy | - | 100 | 2x3 | In chai nước ngay lập tức, 4 kJ cho chai nhỏ | Dr. Jackson | không |
| box-cutter | - | Dụng cụ | - | 28 | 4x1 | Dao rọc giấy | Scav Addict, Scavenger, Eleanor | không |
| brass-casings | Vỏ đạn | Đạn và nguyên liệu làm đạn | - | 80 | 4x3 | Vỏ đạn cho máy nạp đạn, 20 lần dùng. Giá là của .22 SR; hộp 10mm 110 cr | Retired Gunsmith | không |
| caffeine-pill | - | Hóa chất và thuốc | viên caffeine | 10 | - | Tính là 1 món giúp tỉnh táo. Ép từ 5 ml bột Caffeine khô bằng Chem Finisher | Petty Thief, Lower Level Vendor | không |
| charcoal | Than | Hóa chất và thuốc | Than, than, Than (Charcoal) | - | - | Chất trong bình, nguyên liệu làm Gunpowder. Nung Plant Matter, tinh bột hoặc đường đã khô ở 130–150 °C, được một nửa thể tích. Hình tự vẽ | - | không |
| chem-finisher | - | Máy | - | 300 | 3x3 | Ép hóa chất thành viên, lọ, ống tiêm hoặc thuốc súng ngay, không cần điện | Retired Chemist | không |
| chemical-equipment-module | - | Module và nâng cấp máy | Chem Module | 250 | 2x2 | Module cho máy hóa chất. Heating Plate: 1 cái lên 160 °C, 2 cái chỉnh được nhiệt | Retired Chemist, Dr. Jackson | không |
| chemical-supplies-common | - | Hóa chất và thuốc | - | 50 | 3x2 | Gói hóa chất: cồn, Lipobond, axit, bazơ, lưu huỳnh, men xúc tác | Thief, Revolution Raider, Retired Chemist, Scavenger | không |
| chemical-supplies-restricted | - | Hóa chất và thuốc | - | 100 | 3x2 | Gói hóa chất: 1 Saltpeter, 1 Reducing Agent, 2 N-Methylol Base | Revolution Raider, Retired Chemist | có |
| cleaner-robot | - | Máy | - | 250 | 3x2 | Đặt trong Animal Cage để tự nhặt phân, không tốn điện | Retired Rat Rancher | - |
| codeword-list | - | Giấy tờ, quest, đồ đặc biệt | - | - | 1x1 | Tờ giải mật danh trong yêu cầu của Phe Cách Mạng. Không ai mua | - | - |
| coffee-beans | Hạt cà phê | Trồng trọt và chăn nuôi | Hạt cà phê, hạt cà phê | 28 | - | Bán, trồng lại (1 ra 8 hạt sau 3 đêm) hoặc xay làm Caffeine Pill | Shady Farmer, Retired Farmer | không |
| combat-knife | - | Dụng cụ | - | 75 | 5x1 | Dao chiến đấu | Scav Addict, Scavenger | không |
| combat-machete | Rựa Chiến | Dụng cụ | Rựa Chiến | 185 | 9x1 | Mã tấu, đáng giá nhất trong các loại dao in được | - | không |
| compact-scope | - | Súng | - | 80 | 2x1 | Mod gắn ray, chính xác +30%. Hợp mọi súng gắn được mod | Security Requisition Officer, Mercenary, Upper Level Citizen, Retired Gunsmith | không |
| computer-numerical-control-module | Mô-Đun Điều Khiển Số | Module và nâng cấp máy | CNC Module, Mô-Đun Điều Khiển Số | 400 | 1x4 | Gắn vào 3D Printer để in khung súng, Gun Parts, đầu đạn AP. In chậm 25%, điện +25% | Retired Gunsmith | không |
| crowbar | Xà beng | Dụng cụ | Xà beng | 75 | 6x1 | Phá đống rác cần dụng cụ, cũng là vũ khí cận chiến | Lower Level Citizen, Scavenger | không |
| cryptographic-desequencer | Máy giải mã thẻ | Máy | Desequencer | 350 | 3x3 | Biến 1 thẻ bất kỳ thành thẻ theo chip đang gắn, chip không mất | Dr. Jackson | - |
| current-converter | Bộ chuyển đổi điện | Điện và tăng tốc | Bộ chuyển đổi điện | 300 | 1x2 | Thay pin, lấy điện lưới 1,5 cr/kJ | Dr. Jackson | không |
| decker-heavy-smg | - | Súng | - | 200 | 7x3 | Súng 10mm, sát thương 60, chính xác 45, tin cậy 40, 8 khe mod | Lower Level Gunsmith, Upper Level Citizen | có |
| decker-heavy-smg-frame | - | Súng | - | 130 | 4x2 | Khung súng, gắn 1 Gun Parts thành Decker Heavy SMG | - | có |
| deconstructor | - | Máy | - | 1200 | 3x4 | Tự tháo Ruined Machine qua đêm, 16 linh kiện mỗi đêm, 12 kJ | Retired Junker, Dr. Jackson | không |
| disposable-keycard-blank | Thẻ trắng | Dụng cụ | thẻ trắng | 15 | - | Thẻ trắng, bỏ vào Cryptographic Desequencer để làm thẻ có quyền | Dr. Jackson | - |
| disposable-keycard-command | - | Dụng cụ | - | 125 | - | Mở được mọi ổ khóa thẻ, dùng 1 lần là mất | Thief | có |
| disposable-keycard-engineering | - | Dụng cụ | - | 75 | - | Mở Engineering Foundry Supply Crate, dùng 1 lần là mất | Thief | có |
| disposable-keycard-medical | - | Dụng cụ | - | 75 | - | Mở Medical Bay Supply Crate, dùng 1 lần là mất | Thief | có |
| disposable-keycard-security | - | Dụng cụ | - | 100 | - | Mở Security Department Supply Crate và Evidence Locker, dùng 1 lần là mất | Thief, Lower Level Citizen | có |
| disposable-keycard-service | - | Dụng cụ | - | 40 | - | Mở Service Department Supply Crate, dùng 1 lần là mất | Thief | có |
| disposable-turbo-booster | - | Điện và tăng tốc | - | 35 | 3x2 | Làm xong ngay 1 chu kỳ máy, dùng 1 lần | - | không |
| dna-data-disk | Đĩa Dữ Liệu ADN | Trồng trọt và chăn nuôi | Đĩa Dữ Liệu ADN | 140 | 2x1 | Đĩa chứa 1 đặc tính của hạt, dùng trong DNA Manipulator để cài sang hạt khác | Dr. Jackson | không |
| dna-manipulator | Máy Thao Túng ADN | Máy | Máy Chỉnh Sửa ADN, Máy Thao Túng ADN | 1000 | 3x3 | Trích đặc tính của hạt ra đĩa, hoặc cài đặc tính trên đĩa vào hạt. Hạt càng phức tạp càng dễ thất bại | Dr. Jackson | không |
| double-barrel-pistol-grip | - | Súng | - | 25 | 2x3 | Tay cầm ngắn cho Double Barrel Shotgun, kiểm soát giật +25, dễ cầm +50. Chung khe với báng | Lower Level Citizen, Mercenary | không |
| double-barrel-shotgun | - | Súng | Double Barrel | 100 | 7x2 | Súng 12 gauge, sát thương 28, chính xác 20, tin cậy 60 | Lower Level Gunsmith, Lower Level Citizen, Mercenary | có |
| double-barrel-stock | - | Súng | - | 25 | 4x2 | Báng cho Double Barrel Shotgun, kiểm soát giật +35, dễ cầm +40 | Lower Level Citizen, Mercenary | không |
| dream-cap | Cây Nấm Mộng | Trồng trọt và chăn nuôi | Cây Nấm Mộng, Dream Cap Mush, Dream Cap Extract | 23 | 1x2 | Nấm, nguyên liệu hóa chất, 97 kcal | Shady Farmer | có |
| dream-cap-neutralizer-hydroponic-module | - | Module và nâng cấp máy | Dream Cap Neutralizer, Module Neutralizer | 150 | 1x4 | Dream Cap thành Meal Cap, +2 nấm. Máy nhanh hơn 15%, bớt 15% điện | Retired Farmer, Dr. Jackson | không |
| dream-cap-nightmare-hydroponic-module | - | Module và nâng cấp máy | Dream Cap Nightmare, Module Nightmare | 150 | 1x2 | Dream Cap thành Nightmare Cap. Máy chậm 33%, điện +50% | Retired Farmer, Dr. Jackson | có |
| dream-cap-spores | Bào Tử Nấm Mộng Ảo | Trồng trọt và chăn nuôi | Bào Tử Nấm Mộng Ảo | 24 | 1x1 | Bào tử trồng Dream Cap | Retired Farmer | có |
| eco-module | - | Module và nâng cấp máy | - | 100 | 2x2 | Điện −32%, tốc độ −16% | Thief, Dr. Jackson, Revolution Raider, Rare Merchant | không |
| eel | Lươn | Trồng trọt và chăn nuôi | Lươn | - | 3x2 | Nuôi trong bể lấy phi lê hạng sang. Chỉ ăn thịt, trưởng thành sau 10 ngày, già từ ngày 36, không sinh sản. Cần 1.200 ml nước | Retired Aquafarmer | - |
| eel-fillet | Phi lê lươn | Trồng trọt và chăn nuôi | Phi lê lươn | 136 | - | Phi lê lươn, 500 kcal, hàng xa xỉ. Auto Butcher cắt từ Eel | - | - |
| efficiency-module | - | Module và nâng cấp máy | - | 70 | 2x2 | Tiết kiệm điện +16%, không giảm tốc độ hay chất lượng | Dr. Jackson | không |
| electric-eel | Lươn điện | Trồng trọt và chăn nuôi | Lươn điện | 100 | 3x2 | Lươn sạc bể, máy và pin cạnh bể, con trưởng thành cho mỗi món 3 kJ mỗi đêm. Chỉ ăn thịt, trưởng thành sau 10 ngày, già từ ngày 36. Cần 1.200 ml nước | Retired Aquafarmer | - |
| electronic-parts-common | - | Kim loại, phế liệu, đồ in 3D | - | 33 | 3x2 | Nâng cấp hoặc sửa nhiều loại máy | Junker, Scav, Salvage Ship Pilot, Revolution Raider, Lower Level Trader, Thief, Eleanor, Scavenger | không |
| empty-beer-bottle | - | Kim loại, phế liệu, đồ in 3D | - | 5 | 1x4 | Vỏ chai bia rỗng, uống Red Imp Beer cũng để lại 1 cái | Eleanor | không |
| energy-cell | Pin | Điện và tăng tốc | - | 110 | 1x2 | Pin 100 kJ, sạc lại được | Supplier, Supply Runner, Dr. Jackson | không |
| energy-cell-mk-ii | - | Điện và tăng tốc | - | 280 | 1x2 | Pin 250 kJ, sạc lại được | Dr. Jackson | không |
| energy-drink | Nước tăng lực | Trồng trọt và chăn nuôi | Nước tăng lực, nước tăng lực | 18 | 1x2 | Đồ uống, tính là 1 món giúp tỉnh táo và 350 ml nước | Petty Thief, Lower Level Trader, Scavenger | không |
| eternal-rejuvenation-serum | Huyết Thanh Tái Sinh Vĩnh Cửu Eternal | Hóa chất và thuốc | Huyết Thanh Tái Sinh Vĩnh Cửu Eternal, Huyết thanh Eternal, huyết thanh Eternal | 500 | 2x2 | Kem dưỡng da tế bào gốc, hàng xa xỉ. Chỉ để bán. Mua của Thief thì dính nhãn đồ ăn cắp | Thief | không |
| evaporator | Máy Bay Hơi | Máy | Máy Bay Hơi, Máy bay hơi, máy bay hơi | 300 | 3x3 | Làm bay hơi 300 ml mỗi đêm | Retired Chemist, Retired Water Merchant | không |
| evaporator-solvent-recovery-module | - | Module và nâng cấp máy | - | 275 | 1x4 | Evaporator thu lại cồn. Quality +50%, điện +25% | Retired Chemist | không |
| express-foregrip | - | Súng | - | 40 | 2x2 | Tay cầm dưới nòng, kiểm soát giật +10%, dễ cầm +20%. Cho Peacemaker, Rampart, Double Barrel, Stinger, Decker | Security Requisition Officer | không |
| extended-10mm-magazine | - | Súng | - | 50 | 1x3 | Băng đạn 10mm, chứa 19 viên | Security Requisition Officer, Mercenary, Upper Level Citizen, Retired Gunsmith | không |
| extended-22-magazine | - | Súng | - | 35 | 1x3 | Băng đạn .22, chứa 48 viên | Lower Level Citizen | không |
| fillerweed | - | Trồng trọt và chăn nuôi | - | 11 | 1x2 | Rau trồng 1 đêm là thu, 150 kcal, trả lại 1-2 hạt mỗi vụ | - | - |
| fillerweed-production-hydroponic-module | - | Module và nâng cấp máy | - | 115 | 1x4 | +4 Fillerweed mỗi vụ nhưng không trả hạt. Điện +25% | Retired Farmer, Dr. Jackson | không |
| fish-scrap | - | Trồng trọt và chăn nuôi | - | 4 | - | Vụn cá, 100 kcal. Người không ăn được, cá ăn thịt và cá ăn tạp ăn được | - | - |
| flashlight | Đèn pin | Dụng cụ | Đèn pin | 40 | 3x1 | Mang theo thì giảm nửa khả năng bị thương khi lục bãi phế liệu | Dr. Jackson | không |
| flux-smelting-agent-advanced | - | Kim loại, phế liệu, đồ in 3D | - | 300 | 2x2 | Nâng thỏi kim loại 1 bậc tinh khiết, dùng mãi | Rare Merchant, Revolution Raider | không |
| flux-smelting-agent-basic | - | Kim loại, phế liệu, đồ in 3D | - | 4 | 1x1 | Nâng thỏi kim loại 1 bậc tinh khiết, dùng 1 lần | Dr. Jackson, Supplier, Supply Runner, Eleanor, Scavenger | không |
| fridge | Tủ lạnh | Máy | Tủ lạnh, tủ lạnh | 100 | 3x3 | Ướp lạnh đồ uống qua đêm, bán thêm 20% giá. Tốn 2 kJ mỗi đêm | Dr. Jackson | không |
| furnace | Lò Luyện Kim | Máy | Lò Luyện Kim, Lò Nung | 200 | 3x3 | Mỗi đêm nấu 2 quặng hoặc sắt vụn thành 1 thỏi kim loại | Dr. Jackson | không |
| furnace-module-junk-processing | - | Module và nâng cấp máy | - | 120 | 1x4 | Lò biến 6 Junk thành 4 Sắt Vụn | Dr. Jackson | không |
| gene-scanner | Máy Quét Gen | Dụng cụ | Máy Quét Gen | 500 | 2x3 | Đang bật thì xem được toàn bộ gen của con vật | Dr. Jackson, Retired Rat Rancher | không |
| glass-cullet | - | Kim loại, phế liệu, đồ in 3D | - | 15 | 2x2 | Nguyên liệu in chai thủy tinh | Scavenger | không |
| glass-shard | - | Kim loại, phế liệu, đồ in 3D | - | 2 | 3x1 | Nhặt ở bãi phế liệu, Recycler đổi 10 mảnh ra 1 Glass Cullet | Eleanor | không |
| graft-tilapia | - | Trồng trọt và chăn nuôi | - | - | - | Cá nhạy chất thải gấp đôi. Cần 750 ml nước, trưởng thành sau 8 ngày | - | - |
| graft-tilapia-roe | - | Trồng trọt và chăn nuôi | - | 60 | 1x1 | Trứng Graft Tilapia, 60 kcal. Chưa thụ tinh thì băng được vết thương đang chảy máu | Retired Aquafarmer | không |
| gun-parts | Linh kiện súng | Kim loại, phế liệu, đồ in 3D | linh kiện súng | 25 | 3x2 | Gắn 1 cái vào khung là thành súng, hoặc sửa súng cũ lên một bậc | Thief, Eleanor | không |
| gunpowder | Thuốc súng | Đạn và nguyên liệu làm đạn | Thuốc súng, thuốc súng | 90 | 2x3 | 60 lần dùng. Mỗi viên .22 SR tốn 2, 10mm tốn 3, 12 gauge tốn 4 | Retired Gunsmith, Lower Level Citizen, Mercenary | không |
| gutter-tilapia | - | Trồng trọt và chăn nuôi | - | - | - | Cá chịu nước bẩn, hút kim loại nặng và hóa chất khỏi bể. Cần 750 ml nước, trưởng thành sau 10 ngày | - | - |
| gutter-tilapia-roe | - | Trồng trọt và chăn nuôi | - | 15 | 1x1 | Trứng Gutter Tilapia. Đã thụ tinh thì sau 1 đêm nở 6 cá con. 60 kcal | Retired Aquafarmer | không |
| gutterflow-pellet | - | Trồng trọt và chăn nuôi | - | 40 | 2x2 | Thức ăn cho cá, 4.000 kcal. Quá 25% khẩu phần thì thịt cá mất 75% giá | Retired Aquafarmer | không |
| gutterflow-press | - | Máy | - | 300 | 2x3 | Lắp vào Máy Lọc Nước, ép chất thải hữu cơ thành thức ăn cá | Retired Aquafarmer | không |
| hacked-blank-keycard | - | Dụng cụ | - | 400 | 2x2 | Lưu lượt mở khóa: mỗi Disposable Keycard chép vào thành 1 lượt, mỗi lượt mở 1 ổ | Dr. Jackson | không |
| hatchet | Rìu | Dụng cụ | Rìu | 55 | 4x2 | Dọn cây trong Máy Thủy Canh, mổ thịt, vũ khí cận chiến | Lower Level Weapon Trader, Scavenger, Retired Farmer | không |
| heating-plate | - | Máy | - | 250 | 3x3 | Đun tới 99 °C. 1 Chemical Equipment Module lên 160 °C, 2 cái chỉnh được nhiệt | Retired Chemist | không |
| high-capacity-10mm-magazine | - | Súng | - | 40 | 1x2 | Băng đạn 10mm, chứa 14 viên | Security Requisition Officer, Mercenary, Upper Level Citizen, Retired Gunsmith | không |
| high-capacity-22-magazine | - | Súng | - | 25 | 1x2 | Băng đạn .22, chứa 24 viên | Lower Level Citizen, Retired Gunsmith | không |
| hivemind-ar-reflex-sight | - | Súng | - | 120 | 2x1 | Mod gắn ray, chính xác +30%, không làm khó cầm. Hợp mọi súng gắn được mod | Security Requisition Officer, Upper Level Citizen, Retired Gunsmith | không |
| huge-nutrifruit | Nutrifruit khổng lồ | Trồng trọt và chăn nuôi | Nutrifruit khổng lồ | 32 | - | 1.200 kcal. Quả Nutrifruit cỡ khổng lồ, đoán xay ra khoảng 144 ml tinh bột và đường | - | không |
| hydratech-micro-water-purifier | - | Nước | HydraTech Micro, HydraTech | 325 | 2x2 | Đưa nước lên 98% ngay. Độ bền 300, mỗi 100 ml tốn 1, tức 30 L | Upper Level Citizen, Thief, Dr. Jackson | không |
| hydroponic-nutrient-tablet | - | Trồng trọt và chăn nuôi | - | 5 | 1x1 | Hòa tan ra 15 ml Mineral cho cây thủy canh, cũng dùng làm Saltpeter | - | không |
| hydroponic-nutrient-tablet-bottle | - | Trồng trọt và chăn nuôi | - | 1 | 1x2 | Lọ đựng tối đa 9 viên Hydroponic Nutrient Tablet, mua thì có sẵn 9 viên. Giá ghi là của lọ | Supplier, Supply Runner, Retired Farmer | không |
| hydroponic-system | Máy Thủy Canh | Máy | Máy Thủy Canh, máy thủy canh, Giàn Thủy Canh | 300 | 3x4 | Trồng 1 hạt trong bình nước, 8 kJ mỗi đêm | Dr. Jackson, Retired Farmer | không |
| hydroreed-filter | Lõi Lọc Cây Thủy Sậy | Nước | Lõi Lọc Cây Thủy Sậy, Lõi sậy | 20 | 1x2 | Lõi lọc nước, độ bền 250 | - | không |
| hydroreed-filter-hydroponic-module | - | Module và nâng cấp máy | Hydroreed Filter Module | 105 | 1x4 | Mỗi lần thu hoạch Sậy Nước thêm 1 Hydroreed Filter. Điện +15% | Retired Farmer, Dr. Jackson | không |
| hydroreed-seed | Hạt Sậy Nước | Trồng trọt và chăn nuôi | Sậy Nước, Hydroreed | 20 | 1x1 | Bỏ 28% chất bẩn trong nước mỗi đêm, trừ khoáng chất. Trả lại 1 hạt, 50% thêm hạt thứ hai | Retired Farmer | không |
| hypertech-turbo-booster | - | Điện và tăng tốc | - | 15000 | 3x3 | Mỗi chu kỳ nạp 5, tốn 15 cho 1 lần tăng tốc, phần dư giữ lại | Hypertech Smuggler | không |
| improved-internal-springs | - | Súng | - | 20 | 1x1 | Lò xo chắc hơn, giúp súng lên đạn ổn định | Retired Gunsmith, Mercenary, Upper Level Citizen, Lower Level Citizen | không |
| incident-slip | - | Giấy tờ, quest, đồ đặc biệt | - | - | 2x1 | Giấy An Ninh cấp khi báo cáo tội phạm | - | - |
| intake-hopper | Phễu nạp | Máy | Phễu nạp | - | 2x2 | Mỗi đêm hút đồ theo loại đã chọn rồi gửi sang Outlet Hopper đã liên kết. Giá 100 hoặc 300 cr tùy nguồn | Dr. Jackson | không |
| ironcraft-10 | - | Súng | - | 160 | 4x3 | Súng 10mm, sát thương 30, chính xác 40, tin cậy 34 | Old Scav, Lower Level Gunsmith, Mercenary | có |
| ironcraft-10-frame | Khung Súng Ironcraft 10 | Súng | khung súng Ironcraft 10, Khung Súng Ironcraft 10 | 100 | 4x3 | Khung súng, gắn 1 Gun Parts thành Ironcraft 10 | - | có |
| jug-of-water | - | Nước | - | 15 | 4x4 | Bình chứa 6 L | Water Stockpiler, Water Trader, Spacer, Lower Level Citizen, Corporate Representative | không |
| junk | - | Kim loại, phế liệu, đồ in 3D | - | 3 | 3x2 | 6 Junk ra 4 Sắt Vụn trong lò có module Junk Processing | Eleanor | không |
| kitchen-knife | - | Dụng cụ | - | 45 | 5x1 | Dao bếp | Scavenger, Eleanor | không |
| kotton-auto-loom-hydroponic-module | - | Module và nâng cấp máy | Kotton Auto Loom | 200 | 1x4 | Kotton ra vải thay vì sợi. Máy chậm 50%, điện gấp đôi | Retired Farmer, Dr. Jackson | không |
| kotton-fabric | Vải Sợi Kotton | Hóa chất và thuốc | Vải Sợi Kotton | 65 | 3x1 | Vải lọc thô, gắn vào Water Pitcher để giữ bã, Plant Matter và cặn không tan. Không lọc được nước uống | Shady Farmer, Retired Chemist, Supplier, Supply Runner, Eleanor, Scavenger | không |
| kotton-seed | Hạt Kotton | Trồng trọt và chăn nuôi | Hạt Kotton | 20 | 1x1 | Trồng trong Máy Thủy Canh 6 đêm ra sợi Kotton, gắn Kotton Auto Loom thì ra vải | Retired Farmer, Supplier, Supply Runner, Scavenger | không |
| labeler | Máy dán nhãn | Dụng cụ | Máy dán nhãn | 50 | 2x3 | Sửa nhãn món dán được, cất trong Hồ sơ được | Dr. Jackson | không |
| lancewell-revolver | - | Súng | - | 240 | 4x3 | Súng .45 AFP, sát thương 36, chính xác 52, tin cậy 50, không gắn mod | Lower Level Gunsmith, Mercenary | có |
| large-nutrifruit | Nutrifruit lớn | Trồng trọt và chăn nuôi | Nutrifruit lớn | 18 | - | 600 kcal. Quả Nutrifruit cỡ lớn, đoán xay ra khoảng 72 ml tinh bột và đường | - | không |
| laser-sight | - | Súng | - | 50 | 1x1 | Tia laser ngắm, súng dễ cầm hơn | Security Requisition Officer, Mercenary, Upper Level Citizen, Lower Level Citizen | không |
| liberator-3d-printed-pistol | - | Súng | Liberator | 40 | 4x3 | Súng nhựa .22 SR, sát thương 15, chính xác 15, tin cậy 15 | - | có |
| livestock-feed-dispenser | Máy trộn thức ăn | Máy | Máy trộn thức ăn, máy trộn thức ăn | 300 | - | Trộn đồ ăn thành kcal rồi tự cho vật nuôi ăn mỗi đêm. Chứa 40.000 kcal, không tốn điện | Retired Rat Rancher, Retired Aquafarmer, Dr. Jackson | - |
| magnifying-glass | Kính lúp | Dụng cụ | Kính lúp | 50 | 3x3 | Kiểm định món chưa sở hữu | Dr. Jackson | không |
| makeshift-red-dot-sight | - | Súng | - | 25 | 1x1 | Kính chấm đỏ in 3D, kém tin cậy hơn loại thật | Lower Level Citizen | không |
| meal-cap | - | Trồng trọt và chăn nuôi | - | 19 | 1x2 | Nấm ăn hợp pháp, 195 kcal | - | không |
| meat-cleaver | - | Dụng cụ | - | 65 | 5x2 | Dao chặt thịt | Retired Rat Rancher, Scavenger, Retired Aquafarmer, Thief | không |
| medical-bay-supply-crate | Thùng y tế | Kho chứa | thùng y tế | 200 | 6x4 | Mở bằng thẻ Medical hoặc Command, 25% có túi máu xanh, 50% có túi máu đỏ | Thief | không |
| metal-ingot | Thỏi Kim Loại | Kim loại, phế liệu, đồ in 3D | Thỏi Kim Loại | 50 | 3x2 | Nâng cấp Bồn Nước và máy khác. Loại Perfect giá 150 cr | - | không |
| metal-ore | Quặng Kim Loại | Kim loại, phế liệu, đồ in 3D | Quặng Kim loại, Quặng Kim Loại | 15 | 3x2 | 2 quặng nấu ra 1 thỏi, tinh khiết hơn dùng Sắt Vụn | Miner, Revolution Quartermaster, GP Mining Courier | không |
| metal-printer-module | Mô-Đun In Kim Loại | Module và nâng cấp máy | Mô-Đun In Kim Loại | 300 | 1x4 | Gắn vào 3D Printer để in đồ kim loại. Điện +50% | Retired Gunsmith | không |
| metallurgy-manual | - | Kim loại, phế liệu, đồ in 3D | - | 25 | 2x3 | Hướng dẫn dùng lò luyện kim | Dr. Jackson | không |
| mind-reprogrammer | - | Giấy tờ, quest, đồ đặc biệt | - | 5000 | 3x2 | Đổi perk, tốn điểm sạc | Hypertech Smuggler | không |
| mini-alcohol-bottle | Chai cồn nhỏ | Hóa chất và thuốc | chai cồn nhỏ, Chai cồn nhỏ | 3 | - | Chai 250 ml gồm 175 ml cồn và 75 ml nước, tức 70% cồn. Dùng để đun Coffee Bean Mush thành Caffeine | - | - |
| mirage-projector | - | Máy | - | 400 | 3x3 | Chạy qua đêm thì hôm sau phố trước tiệm hút khách hơn, 16 kJ | Dr. Jackson | không |
| module-bay-expansion-kit | - | Module và nâng cấp máy | - | 150 | 2x2 | Mở rộng khay module của 1 máy, dùng 1 lần, trừ máy hóa chất | Revolution Raider, Dr. Jackson | không |
| module-programmer | - | Máy | - | 500 | 3x3 | Đổi ngẫu nhiên 1 trait của module, tốn 1 điểm. Mỗi đêm nạp 1 điểm, 24 kJ | Rare Merchant, Dr. Jackson, Thief | không |
| moisture-farm | - | Máy | - | 350 | 3x3 | 850 ml nước Ghostwater mỗi đêm, 6 kJ | Retired Water Merchant, Dr. Jackson | không |
| morsel | - | Trồng trọt và chăn nuôi | - | 30 | 2x1 | Miếng thịt vụn từ 100 g chuột, 275 kcal. Cá ăn thịt như Eel ăn được | - | - |
| nestfire-compact | - | Súng | - | 120 | 4x3 | Súng .22 SR, sát thương 20, chính xác 30, tin cậy 30 | Lower Level Gunsmith, Lower Level Citizen | có |
| nestfire-compact-frame | - | Súng | - | 70 | 4x3 | Khung súng, gắn 1 Gun Parts thành Nestfire Compact | - | có |
| neural-core-module-capped | - | Module và nâng cấp máy | Neural Core (Capped) | 250 | 2x2 | Tốc độ +100%, Quality +50%, điện gấp đôi | - | có |
| neural-core-module-uncapped | - | Module và nâng cấp máy | Neural Core (Uncapped) | 1500 | 2x2 | Tốc độ +200%, Quality +100%, điện gấp đôi | Hypertech Smuggler | có |
| nightmare-cap | Nấm Ác Mộng | Trồng trọt và chăn nuôi | Nấm Ác Mộng, Nightmare Extract | 26 | 1x2 | Nấm độc, nguyên liệu Nightmare Dust | Shady Farmer | có |
| node-medium | - | Module và nâng cấp máy | - | 50 | 1x2 | Khung gắn thêm, tăng chỉ số module kề bên | Dr. Jackson | không |
| nomore-injector | Ống Tiêm Nomore | Hóa chất và thuốc | Ống Tiêm Nomore | 50 | 4x1 | Thuốc giảm đau không gây nghiện, hoãn cơn nghiện. Ép từ 4 ml Nomore khô bằng Chem Finisher | - | không |
| nutrifruit | - | Trồng trọt và chăn nuôi | - | 12 | 2x2 | 300 kcal. Xay ra khoảng 250 ml, trong đó 45 ml tinh bột và đường | Hydroponic Farmer, Scavenger, Food Thief, Retired Rat Rancher | không |
| nutrifruit-hydroponic-module | - | Module và nâng cấp máy | - | 150 | 1x4 | +1 Nutrifruit mỗi vụ. Máy chậm 10%, điện +10% | Retired Farmer, Dr. Jackson | không |
| nutrifruit-seed | Hạt Nutrifruit | Trồng trọt và chăn nuôi | Hạt Nutrifruit, hạt Nutrifruit | 40 | 1x1 | Gen vô sinh nên gần như không trả lại hạt | - | không |
| outlet-hopper | Phễu xả | Máy | Phễu xả | - | 2x2 | Nhận đồ từ mọi Intake Hopper đã liên kết. Giá 100 hoặc 300 cr tùy nguồn | Dr. Jackson | không |
| overclock-module | - | Module và nâng cấp máy | Overclock | 100 | 2x2 | Tốc độ +36%, điện +44% | Thief, Dr. Jackson, Revolution Raider | không |
| oxymore-injector | Ống Tiêm Oxymore | Hóa chất và thuốc | Ống Tiêm Oxymore, Oxymore | 50 | 4x1 | Thuốc giảm đau gây nghiện, hợp pháp. Phe Cách Mạng gọi là "đồ giải khát" | Upper Level Pharmacist, Pharmacist, Mid-Level Nurse, Security Requisition Officer, Courier, Lower Level Vendor, Shifty Dealer, Thief, Petty Thief, Scavenger | không |
| peacemaker-heavy-smg | - | Súng | - | 280 | 7x3 | Súng 10mm, sát thương 65, chính xác 50, tin cậy 65 | Revolution Raider, Security Requisition Officer, Upper Level Citizen | có |
| peat | Thịt hộp | Trồng trọt và chăn nuôi | - | 25 | 2x2 | Thịt hộp, 800 kcal. Đồ hộp nên thả rời thì vật nuôi không ăn | Scavenger, Food Thief, Lower Level Trader, Lower Level Laborer, Petty Thief | không |
| performance-module | - | Module và nâng cấp máy | - | 70 | 2x2 | Tốc độ +16% | Thief, Dr. Jackson, Revolution Raider, Rare Merchant, Upper Level Citizen, Scavenger | không |
| pilk | - | Trồng trọt và chăn nuôi | - | 16 | 2x3 | Hộp sữa, 600 kcal, rẻ nhất tính theo kcal | Food Thief, Lower Level Laborer, Petty Thief, Lower Level Trader, Scavenger | - |
| plant-analyzer | - | Trồng trọt và chăn nuôi | - | 200 | 2x3 | Xem khoảng khoáng, lượng nước, độ nhạy tạp chất và điểm tăng trưởng của cây | Retired Farmer, Dr. Jackson | không |
| plasma-cutter | Máy cắt Plasma | Dụng cụ | Máy cắt Plasma | 80 | 1x4 | Tháo máy hỏng ra 4 Sắt Vụn | Scavenger, Retired Junker | không |
| powerbloc | Cục sạc pin | Điện và tăng tốc | Cục sạc pin, cục sạc pin | 200 | 2x2 | Sạc 2 kJ mỗi đêm cho mỗi pin và máy đặt kề, nhiều cục cộng dồn | Dr. Jackson | không |
| primers | Hạt nổ | Đạn và nguyên liệu làm đạn | Hạt nổ, hạt nổ | 50 | 3x2 | 1 nắm khoảng 50 lần dùng, mỗi viên đạn tốn 1 | Retired Gunsmith, Lower Level Citizen, Mercenary | không |
| programmable-3d-printer-chip | - | Kim loại, phế liệu, đồ in 3D | - | 400 | 1x1 | Chép công thức của các chip bạn có vào một chip, chip gốc vẫn còn | Dr. Jackson | không |
| quality-module | - | Module và nâng cấp máy | - | 70 | 2x2 | Quality +8%, không tốn tốc độ hay điện | Thief, Dr. Jackson, Revolution Raider, Rare Merchant, Upper Level Citizen, Scavenger | không |
| rampart-dual-action-shotgun | - | Súng | - | 310 | 7x3 | Súng 12 gauge, sát thương 85, chính xác 50, tin cậy 75 | Security Requisition Officer | có |
| rat | Chuột Cống | Trồng trọt và chăn nuôi | Chuột Cống, Chuột | - | 2x1 | Nuôi trong Animal Cage, sinh sản và thải phân mỗi đêm | Retired Rat Rancher | - |
| raw-meat-small | Thịt sống miếng nhỏ | Trồng trọt và chăn nuôi | - | 65 | - | Thịt sống, 550 kcal. Cá ăn thịt như Eel ăn được | - | - |
| raw-meat-standard | Thịt sống miếng thường | Trồng trọt và chăn nuôi | - | 159 | 3x2 | Thịt sống, 1.200 kcal | Lower Level Citizen, Thief | không |
| recharger | Máy sạc pin | Điện và tăng tốc | Máy sạc pin | 150 | 4x2 | Chứa 4 pin, sạc mỗi pin 3 kJ mỗi đêm khi có điện | Dr. Jackson | không |
| recirculating-aquaculture-system | Bể cá | Máy | Bể cá, bể cá | 300 | 4x3 | Nuôi cá, 12.000 ml nước, 5 kJ mỗi đêm. Có ô gắn máy lọc, Livestock Feed Dispenser và Auto Butcher | Dr. Jackson | - |
| recycler | Máy tái chế | Máy | Máy tái chế | 225 | 3x3 | Mỗi đêm rã 4 món thành Sắt Vụn, nhựa in và thủy tinh vụn, 6 kJ | Retired Junker, Dr. Jackson | không |
| red-imp-beer | - | Trồng trọt và chăn nuôi | - | 18 | 1x4 | Bia, đồ uống có cồn. Uống xong để lại 1 Empty Beer Bottle | Petty Thief, Lower Level Trader, Scavenger | không |
| red-dot-sight | - | Súng | - | 60 | 1x1 | Kính ngắm chấm đỏ, bắt mục tiêu nhanh | Security Requisition Officer, Mercenary, Upper Level Citizen, Lower Level Citizen | không |
| refinement-module | - | Module và nâng cấp máy | Refinement | 100 | 2x2 | Quality +25%, tốc độ −8%, điện +15% | Thief, Dr. Jackson, Revolution Raider | không |
| republic-transmitter | - | Giấy tờ, quest, đồ đặc biệt | - | - | 1x1 | Máy phát để giấu vào hộp đồ chơi của Lou. Để lộ trên quầy khi Lou ghé là bị phát hiện | - | - |
| rubbing-alcohol | Cồn Xoa Bóp Sát Trùng | Hóa chất và thuốc | Cồn Xoa Bóp Sát Trùng | 35 | 1x2 | Đồ y tế, chỉ để bán. Không nguồn nào ghi công thức dùng tới | Thief, Petty Thief, Scavenger | không |
| ruined-machine-small | Xác máy | Kim loại, phế liệu, đồ in 3D | Xác máy, xác máy | 165 | 3x2 | Mở ra tháo lấy linh kiện. Cắt cả máy ra 2 Junk, 1 Sắt Vụn, 1 Wire nhưng mất đồ bên trong | Scavenger, Scrapper | không |
| scrap-metal | Sắt Vụn | Kim loại, phế liệu, đồ in 3D | Sắt Vụn | 10 | 3x2 | Sửa máy, nâng cấp Bồn Nước và Hộp đồ nghề, nấu thành thỏi | Junker, Scav, Scavenger | không |
| screwdriver | Tua vít | Dụng cụ | Tua vít | 25 | 1x3 | Tháo ốc từ máy hỏng | Retired Gunsmith, Scavenger, Retired Junker | không |
| sealed-water-ration-small | - | Nước | - | 15 | 1x2 | 375 ml nước Basewater | Water Trader, Scavenger | không |
| sealed-water-ration-standard | - | Nước | Sealed Water Ration | 30 | 2x2 | 750 ml nước Basewater | Retired Winemaker, Water Trader, Scav | không |
| security-department-evidence-locker | Tủ tang vật | Kho chứa | Evidence Locker, tủ tang vật | 200 | 6x4 | Mở bằng thẻ Security hoặc Command, 6% có túi máu xanh | Thief, Georgio, Lower Level Citizen | có |
| security-wanted-list | - | Giấy tờ, quest, đồ đặc biệt | - | - | 2x3 | Danh sách truy nã, báo cáo đúng người thì có thưởng | Officer Lun | - |
| self-charging-energy-cell | Pin tự sạc | Điện và tăng tốc | Pin tự sạc | 500 | 1x2 | Pin 100 kJ, mỗi đêm tự thêm 4 kJ | Rare Merchant, Upper Level Citizen, Revolution Raider, Dr. Jackson | không |
| sentinel-mk-iii | - | Súng | - | 200 | 4x3 | Súng 10mm, sát thương 30, chính xác 45, tin cậy 42 | Revolution Raider, Security Requisition Officer, Officer Lun, Upper Level Citizen, Lower Level Citizen | có |
| small-eel-fillet | - | Trồng trọt và chăn nuôi | - | 68 | - | Phi lê lươn nhỏ, 250 kcal, hàng xa xỉ | - | - |
| small-morsel | - | Trồng trọt và chăn nuôi | - | 15 | 1x1 | Miếng thịt vụn nhỏ từ 50 g chuột, 140 kcal. Cá ăn thịt như Eel ăn được | - | - |
| small-nutrifruit | Nutrifruit nhỏ | Trồng trọt và chăn nuôi | Nutrifruit nhỏ | 8 | - | 225 kcal. Quả Nutrifruit cỡ nhỏ, đoán xay ra khoảng 27 ml tinh bột và đường | - | không |
| smugglers-bay | - | Kho chứa | - | - | - | Kho 5×5, Loan Shark không tịch thu, An Ninh không thấy. Quà của Lou | - | - |
| soda | - | Trồng trọt và chăn nuôi | - | 15 | 1x2 | Nước ngọt có ga, tính là 350 ml nước | Scavenger, Petty Thief, Lower Level Trader | không |
| stinger-smg | - | Súng | - | 170 | 7x3 | Súng .22 SR, sát thương 30, chính xác 35, tin cậy 36, 8 khe mod | Lower Level Gunsmith, Mercenary | có |
| stinger-smg-frame | - | Súng | - | 110 | 4x2 | Khung súng, gắn 1 Gun Parts thành Stinger SMG | - | có |
| storage-bay-expansion-kit | - | Kho chứa | - | 1000 | 2x2 | +2 tab cho Storage Bay, +1 cho bản Extended, tối đa 5 tab | Dr. Jackson | không |
| storage-bay-extended | - | Kho chứa | - | 850 | 3x3 | Kho 17×10 ô | Dr. Jackson | không |
| sturgeon | Cá tầm | Trồng trọt và chăn nuôi | Cá tầm | - | - | Cá ăn thịt, cần 3.000 ml nước, trưởng thành sau 18 ngày, già từ ngày 80, không sinh sản | - | - |
| super-yeast | Siêu Men | Rượu | Siêu Men | 20 | 1x2 | Rượu BloomBerry ủ 1 đêm thay vì 4 | Retired Winemaker, Thief | không |
| suppressor | Giảm thanh | Súng | giảm thanh | 55 | 2x1 | Giảm thanh, gắn khe nòng | Security Requisition Officer, Mercenary, Upper Level Citizen, Lower Level Citizen | không |
| sync-self-refilling-neuroactive-perfume | Nước hoa SYNC | Giấy tờ, quest, đồ đặc biệt | Nước hoa SYNC | 1000 | 2x3 | +15% lợi khi mặc cả với khách hiện tại. 5 lần dùng, 3 đêm hồi 1 lần | Eleanor | không |
| synthetic-yeast | Men Nhân tạo | Rượu | Men Nhân tạo | 8 | 1x2 | Ủ 2 đêm thay vì 4, chỉ ra rượu GloomBerry | Petty Thief, Thief | có |
| tilapia | Cá rô phi | Trồng trọt và chăn nuôi | - | - | - | Cá nuôi trong bể, cần 750 ml nước, trưởng thành sau 8 ngày, già từ ngày 27 | - | - |
| tilapia-fry | Cá rô phi con | Trồng trọt và chăn nuôi | Cá rô phi con | - | 2x2 | Đàn 6 cá con nở từ Tilapia Roe đã thụ tinh, tới ngày 3 tách thành 6 Tilapia. Ngoài bể thì mất | - | - |
| tilapia-roe | - | Trồng trọt và chăn nuôi | - | 30 | 1x1 | Trứng Tilapia. Đã thụ tinh thì sau 1 đêm nở 6 cá con. 60 kcal | Retired Aquafarmer | không |
| toolbox | Hộp đồ nghề | Dụng cụ | Hộp đồ nghề | 150 | 4x3 | 3 ô dụng cụ, mỗi Sắt Vụn thêm 1 ô, tối đa 9 | Dr. Jackson, Retired Junker | không |
| toy-laser-pointer | - | Súng | - | 18 | 2x1 | Bút laser đồ chơi, công suất thấp | Lower Level Citizen | không |
| underground-exchange-directive | Chỉ Thị Giao Dịch Ngầm | Giấy tờ, quest, đồ đặc biệt | Chỉ Thị Giao Dịch Ngầm | - | 2x3 | Danh sách đổi đồ: bỏ đồ vào Thùng Rác, cần Dịch vụ Vệ sinh | - | - |
| used-10mm-casings | - | Đạn và nguyên liệu làm đạn | - | 22 | 2x2 | Vỏ 10mm đã bắn, máy nạp đạn làm sạch được | Mercenary, Upper Level Citizen | không |
| used-22-sr-casings | - | Đạn và nguyên liệu làm đạn | - | 16 | 2x2 | Vỏ .22 SR đã bắn, máy nạp đạn làm sạch được | Lower Level Citizen | không |
| uv-lamp | Đèn khử UV | Nước | Đèn khử UV, Đèn UV, đèn UV | 150 | 5x1 | Biến hết vi sinh trong bình nước thành nước, dùng mãi | Dr. Jackson | không |
| vial-of-nightmare-dust | - | Hóa chất và thuốc | Nightmare Dust | 36 | 1x1 | Chất độc, làm bằng Chem Finisher | - | có |
| water-drain | - | Nước | - | - | 8x2 | Đổ bỏ nước trong bình, có sẵn trong cửa hàng | - | - |
| water-faucet | - | Nước | - | - | 10x5 | Nước vô hạn sau khi mua nâng cấp, độ sạch đổi mỗi ngày | - | - |
| water-filter | Lõi lọc nước | Nước | - | 25 | 1x2 | Lõi lọc, độ bền 400, giữ được 200 ml cặn. Gắn vào bể cá hoặc Water Pitcher để giữ Organic Waste, Microplastic, Physical Contaminant, Mineral và cặn không tan | Retired Aquafarmer, Retired Water Merchant, Retired Chemist, Retired Farmer, Supplier, Supply Runner, Petty Thief, Scavenger | - |
| water-pitcher | Bình Lọc Nước Có Quai | Nước | Bình Rót Nước, Bình Lọc Nước Có Quai | 25 | 3x4 | Bình 3 L có ô gắn lõi lọc, không gắn được UV Lamp | Retired Farmer, Retired Water Merchant, Retired Chemist, Supplier, Supply Runner, Scavenger | không |
| water-purification-tablet | - | Nước | - | 6 | 1x1 | Diệt phần lớn vi sinh, thêm 15 ml chlorine vào nước | - | không |
| water-purifier | Máy Lọc Nước | Máy | Máy lọc, máy lọc, Máy Lọc Nước, Máy lọc nước, máy lọc nước, Water Purifier | 250 | 3x4 | Lọc 1 bình nước mỗi đêm, 4 kJ. Không module tối đa 99,01%, từ 100 Quality lên 99,91% | Retired Water Merchant, Dr. Jackson | không |
| water-tank | Bồn Nước | Nước | Bồn Nước, bồn nước | 350 | 4x4 | Chứa 20 L, nâng tới 50 L. Mỗi Sắt Vụn +2 L | Retired Water Merchant, Dr. Jackson | không |
| wine-bottle | - | Rượu | - | 12 | 1x4 | 750 ml, bỏ nước và quả vào là ủ rượu, 4 đêm | Junker, Retired Winemaker, Supplier | không |
| wine-bucket-brew | Rượu ủ xô | Rượu | - | 85 | 1x4 | 1 điểm, giá −15% | - | không |
| wine-gloomberry | Rượu GloomBerry | Rượu | GloomBerry, rượu GloomBerry | 44 | 1x4 | Rượu giả ủ bằng Men Nhân tạo, giá cố định | - | có |
| wine-homebrew | Rượu vang Tự nấu ở nhà | Rượu | Rượu vang Tự nấu ở nhà | 100 | 1x4 | 2 điểm, đúng giá gốc | - | không |
| wine-master-vintage | Rượu vang Kiệt tác Đỉnh cao | Rượu | Rượu vang Kiệt tác Đỉnh cao | 175 | 1x4 | Từ 6 điểm, giá +75% | - | không |
| wine-production | Rượu vang Đóng chai Tiêu chuẩn | Rượu | Rượu vang Đóng chai Tiêu chuẩn | 125 | 1x4 | 3–4 điểm, giá +25% | - | không |
| wine-reserve | Rượu vang Thượng hạng | Rượu | Rượu vang Thượng hạng | 150 | 1x4 | 5 điểm, giá +50% | - | không |
| wine-undrinkable | Không uống nổi | Rượu | - | 0 | 1x4 | Từ 0 điểm trở xuống, không bán được tiền | - | không |
| wire-cutter | Kìm cắt dây | Dụng cụ | Kìm cắt dây | 40 | 1x3 | Cắt dây từ máy hỏng, 35% ra dây mỗi lần | Retired Rat Rancher, Scavenger, Retired Junker | không |
| wire | Dây điện | Kim loại, phế liệu, đồ in 3D | - | 16 | 2x2 | Cuộn dây điện, chủ yếu để bán | Junker, Scav, Salvage Ship Pilot, Lower Level Trader, Eleanor, Scavenger | không |
| yeast | Men | Rượu | - | 10 | 1x2 | Rượu BloomBerry ủ 2 đêm thay vì 4 | Retired Winemaker, Supplier, Supply Runner | không |
| yeast-bioreactor | Máy nuôi Men | Máy | - | 250 | 2x2 | Men dùng mãi, ủ 2 đêm | Retired Winemaker, Dr. Jackson | không |
| zerochew-tab | - | Hóa chất và thuốc | ZeroChew | 8 | 1x1 | Viên giảm thèm ăn, tính là 1 món giúp tỉnh táo | Petty Thief, Lower Level Trader, Scavenger | không |
