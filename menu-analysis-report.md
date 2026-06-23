# Menu Analysis Report: The Nawaab's Restaurant

We have performed a page-by-page visual analysis of the 24 menu pages stored in `_menu_pages` / `_menu_small` (extracted from the PDF *Nawaab's Menu 3.pdf*) and compared them with the current menu data file in the codebase (`lib/data/menu.ts`).

---

## 🚨 Key Findings & Discrepancies

1. **Current Code is Placeholders/Mock Data**:
   The current file ([menu.ts](file:///c:/Altamash%20Next%20js%20%20Project/the-nawaabs-restaurant/lib/data/menu.ts)) contains a small list of generic Indian restaurant items (e.g., Samosa, Veg Spring Roll, Butter Chicken) with placeholder prices (e.g., Veg Dum Biryani at ₹200, Chicken Dum Biryani at ₹280).
2. **Actual Menu is Much Richer & Premium**:
   The real menu in the images represents a high-end, premium dining experience with a vast selection of specialty Nawabi, Awadhi, Mughlai, and Hyderabadi dishes.
3. **Significant Pricing Differences**:
   The actual prices are much higher. For example:
   - **Zafrani Mutton Biryani**: ₹630 (Actual) vs. **Mutton Dum Biryani**: ₹380 (Website code)
   - **Zafrani Chicken Biryani**: ₹550 (Actual) vs. **Chicken Dum Biryani**: ₹280 (Website code)
   - **Veg Zafrani Biryani**: ₹450 (Actual) vs. **Veg Dum Biryani**: ₹200 (Website code)
4. **Missing Categories & Organization**:
   The website currently has 10 categories, whereas the actual menu has highly specific categories across 24 pages:
   - **Soups & Marag** (including the signature *Mutton Marag* at ₹390/₹690)
   - **Lucknowi Special Kebabs** (split into Mutton and Chicken specialties)
   - **Tandoori Kebabs** (split into Veg, Non-Veg, and Seafood specialties)
   - **Chinese Starters** (split into Veg, Non-Veg, and Seafood specialties)
   - **Chinese Main Course** (Rice, Noodles, Gravies)
   - **Curries** (split into Royal Mutton Selections, Royal Chicken Selections, Seafood Specialties, and Vegetarian Specialties)
   - **Special Tandoori Breads** (including specialty breads like *Lucknowi Sheermal* and *Lucknowi Taftan*)
   - **Nawaabs Special Icecream**
   - **Mocktails** (a rich 2-page specialty mocktail menu, all priced at ₹310)

---

## 📄 Page-by-Page Breakdown of the Real Menu

Below is the exact menu structure and items extracted from each page image:

### Page 1: Cover Page
- Branding: **The Nawaab's Restaurant — Menu**
- Social Handles & Contact:
  - Instagram: `the.nawaabs.restaurant`
  - Facebook: `thenawaabsrestaurantofficial`
  - YouTube: `@TheNawaabs_Restaurant`
  - Email: `info@nawaabs.com`

### Page 2: Welcome / Introduction
- Heading: **Welcome to The Nawaab's - A Royal Culinary Legacy**
- Content: Narrates the heritage of Nawabi courts, Awadhi, Hyderabadi, and Mughlai kitchens.
- Policy Note: *"A 5% service charge is added to your bill. Should you choose to have it waived off, please inform our staff."*

### Page 3: Biryani
- **Zafrani Mutton Biryani**: ₹630
  *Fragrant basmati rice layered with saffron-infused slow-cooked mutton.*
- **Extra Rice**: ₹320
- **Extra Mutton (4 Pcs / 8 Pcs)**: ₹299 / ₹390
  *Additional succulent mutton pieces for a richer biryani experience.*
- **Zafrani Chicken Biryani**: ₹550
  *Authentic Hyderabadi chicken biryani infused with royal saffron and spices.*
- **Chicken 65 Biryani**: ₹550
  *Spicy Chicken 65 layered with fragrant dum biryani rice.*
- **Zafrani Veg Biryani**: ₹450
  *Premium basmati rice cooked with fresh vegetables and saffron.*
- **Paneer Biryani**: ₹480
  *Soft paneer cubes layered with aromatic rice and spices.*
- **Veg Pulav**: ₹450

### Page 4: Soups & Marag
- **Mutton Marag (Half/Full)**: ₹390 / ₹690
  *Traditional Hyderabadi mutton soup simmered with aromatic spices.*

### Page 5: Soups & Marag (continued)
*All soup items are priced as: **Veg: ₹270 / Non-Veg: ₹310***
- **Hot & Sour Soup** (Spicy and tangy Indo-Chinese soup with vegetables or chicken)
- **Manchow Soup** (Oriental soup topped with crispy noodles and bold seasonings)
- **Sweet Corn Soup** (Creamy sweet corn soup prepared with vegetables or chicken)
- **Clear Soup** (Light and healthy broth infused with herbs and delicate spices)

### Page 6: Lucknowi Special Kebabs (Mutton Delicacies)
- **Galouti Kebab**: ₹710
  *Classic melt-in-mouth minced mutton kebabs with royal Awadhi spices.*
- **Nawaabi Boti Kebab**: ₹710
  *Traditional minced mutton kebabs blended with lentils and herbs.*
- **Mutton Noorani Kebab**: ₹710
  *Tender mutton chops marinated in signature spices and grilled.*
- **Patthar Ka Gosht**: ₹710
  *Hyderabadi specialty mutton cooked over a sizzling stone slab.*
- **Mutton Kakori Kebab**: ₹710
  *Juicy mutton strips marinated in mustard oil and grilled perfectly.*
- **Lucknowi Special Mutton Kebab Platter**: ₹3,500
  *Royal assortment of signature mutton kebabs for sharing.*

### Page 7: Lucknowi Special Kebabs (Chicken Delicacies)
- **Chicken Gulnar Tikka**: ₹590
  *Juicy chicken tikka marinated in aromatic spices and grilled perfectly.*
- **Chicken Lazzat Tikka**: ₹590
  *Flavor-packed chicken infused with ginger, garlic, and coriander.*
- **Chicken Akbari Kebab**: ₹590
  *Royal-style chicken kebabs prepared with rich Mughlai marinades.*
- **Chicken Chatkara Kebab**: ₹590
  *Tangy and spicy chicken kebabs bursting with bold flavors.*
- **Lucknowi Mixed Kebab Platter**: ₹2,700
  *Premium selection of chicken and mutton kebabs served together.*

### Page 8: Tandoori Kebabs (Non-Veg Specialties)
- **Mutton Seekh Kebab**: ₹690
  *Minced mutton blended with spices and grilled on skewers.*
- **Tangdi Kebab (4 Pcs)**: ₹590
  *Juicy chicken drumsticks roasted in a traditional clay oven.*
- **Tandoori Chicken (Full/Half)**: ₹450 / ₹650
  *Classic tandoori chicken marinated overnight and flame roasted.*
- **Murgh Nawabi Tikka**: ₹560
  *Royal-style chicken tikka infused with rich Mughlai flavors.*
- **Murgh Angara**: ₹560
  *Smoky and spicy chicken delicacy grilled to perfection.*
- **Murgh Zafrani Tikka**: ₹560
  *Saffron-flavored chicken tikka grilled to smoky perfection.*
- **Murgh Malai Tikka**: ₹560
  *Creamy and succulent chicken tikka marinated with rich spices.*
- **Murgh Banjara Tikka**: ₹560
  *Rustic-style chicken tikka marinated in traditional Indian spices.*
- **Mix Tandoori Kebab Platter**: ₹2,500
  *Assorted signature tandoori kebabs ideal for sharing.*

### Page 9: Tandoori Kebabs (Vegetarian Specialities)
- **Dahi Kebabs**: ₹480
  *Crispy golden kebabs made with hung curd and delicately seasoned spices.*
- **Mushroom Hariyali Tikka**: ₹480
  *Fresh mushrooms marinated in mint, coriander, and aromatic herbs.*
- **Paneer Suhana**: ₹480
  *Soft paneer cubes marinated with royal spices and grilled to perfection.*
- **Malai Paneer Tikka**: ₹480
  *Cottage cheese marinated in a creamy blend of hung curd and mild spices.*
- **Amritsari Ajwaini Paneer Tikka**: ₹480
  *Paneer marinated with ajwain and Punjabi spices, grilled to perfection.*
- **Paneer Shashlik Tikka**: ₹480
  *Grilled paneer skewers with bell peppers, onions, and flavorful spices.*

### Page 10: Tandoori Kebabs (Seafood Kebabs)
- **Kolhapuri Jhinga**: ₹650
  *Juicy prawns cooked in spicy Kolhapuri masala with bold Maharashtrian flavors, finished with aromatic herbs and traditional spices.*
- **Saffroni Zest Jumbo Prawns**: ₹750
  *Succulent jumbo prawns marinated with saffron, aromatic spices, and herbs, grilled to perfection with a rich smoky flavor.*
- **Lasooni Jhinga**: ₹750
  *Succulent prawns flavored with rich garlic marinade and roasted.*
- **Ajwaini Fish Tikka**: ₹750
  *Fish fillets marinated with ajwain and traditional Indian spices.*
- **Tandoori Fish Tikka**: ₹750
  *Tender fish cubes marinated in tandoori spices and char-grilled.*
- **Ajwaini Salmon Fish Tikka**: ₹790
  *Premium salmon marinated with ajwain and aromatic herbs, grilled perfectly.*

### Page 11: Chinese Starters (Chinese Non-Veg Starters)
- **Chicken Manchurian**: ₹550
  *Crispy chicken tossed in a flavorful Indo-Chinese Manchurian sauce.*
- **Chilli Chicken**: ₹550
  *Tender chicken stir-fried with bell peppers, onions, and spicy sauces.*
- **Chicken Majestic**: ₹550
  *Hyderabad's favorite crispy chicken tossed in creamy spicy seasoning.*
- **Pepper Chicken**: ₹550
  *Chicken sautéed with freshly crushed black pepper and herbs.*
- **Chicken Drumstick**: ₹550
  *Crispy fried chicken drumsticks seasoned with signature spices.*
- **Spicy Fried Chicken**: ₹550
  *Golden-fried chicken tossed with fiery spices and herbs.*
- **Schezwan Chicken**: ₹550
  *Chicken stir-fried in spicy Schezwan sauce with vegetables.*
- **Ginger Chicken**: ₹550
  *Aromatic chicken flavored with fresh ginger and oriental spices.*
- **Chicken Lollipop**: ₹550
  *Chicken winglets marinated, fried, and served with spicy dip.*

### Page 12: Chinese Starters (Chinese Veg Starters)
- **Cajun Spicy Potato**: ₹410
  *Crispy potato wedges tossed in creamy Cajun seasoning.*
- **Chilli Paneer**: ₹470
  *Paneer cubes stir-fried with onions, capsicum, and spicy sauces.*
- **Paneer Majestic**: ₹470
  *Crispy paneer tossed in a creamy Hyderabadi-style spicy sauce.*
- **Paneer 65**: ₹470
  *South Indian favorite paneer appetizer with bold spices and curry leaves.*
- **Veg Manchurian**: ₹410
  *Vegetable dumplings tossed in a flavorful Manchurian sauce.*
- **Gobi Manchurian**: ₹410
  *Crispy cauliflower florets coated with spicy Indo-Chinese flavors.*
- **Gobi 65**: ₹410
  *Crunchy cauliflower bites marinated in South Indian spices.*
- **Chilli Mushroom**: ₹450
  *Fresh mushrooms stir-fried with peppers and spicy sauces.*
- **Crispy Corn**: ₹420
  *Golden-fried sweet corn tossed with herbs and seasoning.*
- **Baby Corn Manchurian**: ₹420
  *Crispy baby corn tossed in classic Manchurian sauce.*
- **Chilli Baby Corn**: ₹420
  *Crunchy baby corn stir-fried with peppers and spicy sauces.*
- **French Fries**: ₹350
  *Crispy golden potato fries served with seasoning and dip.*

### Page 13: Chinese Starters (Chinese Seafood Starters)
- **Loose Prawns**: ₹690
  *Crispy fried prawns tossed with signature spices and herbs.*
- **Pepper Prawns**: ₹690
  *Juicy prawns sautéed with freshly crushed black pepper and seasonings.*
- **Golden Fried Prawns**: ₹690
  *Golden-battered prawns fried to perfection and served crisp.*
- **Chilli Prawns**: ₹690
  *Prawns stir-fried with onions, bell peppers, and spicy sauces.*
- **Apollo Fish**: ₹650
  *Hyderabad's famous crispy fish tossed with special spices and curry leaves.*
- **Chilli Fish**: ₹650
  *Tender fish pieces cooked with peppers and spicy chilli sauce.*
- **Fish Fingers**: ₹650
  *Crumb-coated fish fillets fried until golden and crispy.*
- **Fish 65**: ₹650
  *South Indian-style spicy fish appetizer with curry leaves and masalas.*

### Page 14: Chinese Main Course
- **Chicken Fried Rice**: ₹520
  *Wok-tossed rice with chicken, vegetables, and oriental seasonings.*
- **Schezwan Chicken Fried Rice**: ₹520
  *Chicken cooked in fiery Schezwan sauce with vegetables and spices.*
- **Prawns Fried Rice**: ₹570
  *Fragrant rice stir-fried with succulent prawns and oriental flavors.*
- **Mix Non-Veg Fried Rice**: ₹560
  *A hearty combination of chicken, egg, prawns, and vegetables tossed with rice.*
- **Veg Fried Rice**: ₹470
  *Classic fried rice prepared with fresh vegetables and light seasonings.*
- **Veg Schezwan Fried Rice**: ₹470
  *Vegetable fried rice tossed in spicy Schezwan sauce.*
- **Egg Fried Rice**: ₹470
  *Wok-fried rice blended with eggs, vegetables, and savory seasonings.*
- **Chicken Soft Noodles**: ₹470
  *Soft noodles stir-fried with chicken and fresh vegetables.*
- **Chicken Hakka Noodles**: ₹470
  *Traditional Hakka-style noodles tossed with chicken and oriental sauces.*
- **Schezwan Chicken Noodles**: ₹480
  *Noodles cooked with chicken and spicy Schezwan flavors.*
- **Chilli Chicken Gravy**: ₹470
  *Tender chicken served in a flavorful chilli-based gravy.*
- **Chicken 65 Gravy**: ₹470
  *Chicken 65 finished in a rich and spicy gravy preparation.*
- **Ginger Chicken Gravy**: ₹470
  *Chicken cooked in a fragrant ginger-infused gravy.*

### Page 15: Curries (Royal Mutton Selections)
- **Mughlai Mutton Khorma**: ₹710
  *A Rich And Aromatic Mutton Curry Prepared With Nuts, Yogurt, And Royal Spices.*
- **Mutton Pasinda Curry**: ₹710
  *Tender Mutton Simmered In A Luxurious Creamy Cashew Gravy.*
- **Mutton Asaf Jahi**: ₹710
  *A Signature Hyderabadi Preparation Reflecting The Flavors Of The Nizam's Kitchen.*
- **Royal Rajasthani Laal Maas**: ₹710
  *Traditional Fiery Mutton Curry From Rajasthan Prepared With Red Chilies And Aromatic Spices.*
- **Kashmiri Rogan Josh**: ₹710
  *Aromatic Kashmiri-Style Mutton Curry Enriched With Traditional Spices.*
- **Delhi Ki Nalli Nihari**: ₹710
  *Slow-Cooked Mutton Shanks And Marrow Simmered Overnight For Exceptional Flavor.*
- **Punjabi Mutton Kadhai**: ₹710
  *Spicy mutton cooked with onions, tomatoes, and freshly ground spices.*

### Page 16: Curries (Royal Chicken Selections)
- **Special Butter Chicken**: ₹590
  *Boneless chicken cooked in a rich buttery tomato gravy with subtle spices.*
- **Mughlai Chicken Korma**: ₹590
  *A rich chicken curry prepared with nuts, cream, and fragrant spices.*
- **Murgh Asaf Jahi**: ₹590
  *A Hyderabadi specialty featuring succulent chicken in aromatic spices.*
- **Murgh Nilgiri**: ₹590
  *Chicken cooked in a fresh green herb and mint-based gravy.*
- **Murgh Kali Mirch**: ₹590
  *Flavorful chicken preparation highlighted with freshly crushed black pepper.*
- **Murgh Lababdar**: ₹590
  *Chicken cooked in a silky tomato cashew gravy finished with butter and cream.*
- **Hyderabadi Dum Ka Murgh**: ₹590
  *Traditional slow-cooked chicken infused with authentic Hyderabadi flavors.*
- **Murgh Chenghezi**: ₹590
  *A robust and spicy chicken curry inspired by royal North Indian cuisine.*
- **Murgh Musallam**: ₹1250
  *A grand Mughlai delicacy prepared with richly spiced Whole Baby chicken and royal seasonings.*
- **Special Nawabi Bater Ka Salan**: ₹750
  *Tender quail slow-cooked in rich Nawabi-style gravy with saffron and Mughlai spices.*

### Page 17: Curries (Seafood Specialties)
- **Fish Bengali**: ₹590
  *Fresh fish cooked in a traditional Bengali mustard-flavored gravy.*
- **Fish Tikka Masala**: ₹590
  *Grilled fish tikka simmered in a rich and flavorful masala sauce.*
- **Goan Prawns Curry**: ₹590
  *Prawns cooked in an authentic coconut-based Goan curry.*
- **Kerala Shrimp Curry**: ₹590
  *Traditional Kerala-style shrimp curry flavored with coconut and curry leaves.*

### Page 18: Curries (Vegetarian Specialities)
- **Veg Shabnam Curry**: ₹490
  *Seasonal vegetables and mushrooms cooked in a rich creamy gravy.*
- **Veg Zalfrezi**: ₹490
  *Fresh vegetables stir-cooked with peppers, onions, and tangy spices.*
- **Paneer Zalfrezi**: ₹490
  *Cottage cheese tossed with vegetables in a spicy jalfrezi sauce.*
- **Paneer Butter Masala**: ₹490
  *Soft paneer cubes cooked in a rich tomato and butter gravy.*
- **Shahi Paneer**: ₹490
  *Paneer simmered in a royal creamy cashew-based sauce.*
- **Kadai Paneer**: ₹490
  *Paneer cooked with capsicum and onions in freshly ground spices.*
- **Paneer Hyderabadi Masala**: ₹490
  *A flavorful paneer preparation inspired by Hyderabadi cuisine.*
- **Paneer Lababdar**: ₹490
  *Paneer prepared in a smooth and rich tomato-cashew gravy.*
- **Paneer Pasanda**: ₹490
  *Stuffed paneer cooked in a luxurious creamy gravy.*
- **Punjabi Veg Curry**: ₹490
  *A hearty North Indian vegetable curry prepared with traditional spices.*
- **Veg Kolhapuri**: ₹490
  *A spicy Maharashtrian-style mixed vegetable preparation.*
- **Aloo Gobi Masala**: ₹490
  *Classic potato and cauliflower curry cooked with aromatic spices.*
- **Paneer Khurchan**: ₹490
  *Shredded paneer tossed with onions, tomatoes, and flavorful spices.*
- **Dal Tadka**: ₹390
  *Yellow lentils tempered with garlic, cumin, and fresh herbs.*
- **Dal Makhani**: ₹420
  *A North Indian classic prepared with black lentils and kidney beans.*
- **Paneer Methi Matar Malai**: ₹490
  *A rich and creamy preparation of fenugreek leaves, Paneer and green peas.*

### Page 19: Special Tandoori Breads & Rice
- **Lucknowi Taftan**: ₹120
  *Traditional saffron-flavored soft bread baked in a tandoor.*
- **Lucknowi Sheermal**: ₹120
  *Mildly sweet Mughlai flatbread flavored with saffron and milk.*
- **Nawabi Kulcha**: ₹90
  *Soft and flaky royal-style bread baked in a clay oven.*
- **Butter Naan**: ₹80
  *Soft tandoor-baked naan brushed generously with butter.*
- **Garlic Butter Naan**: ₹90
  *Classic naan topped with garlic and butter.*
- **Plain Naan**: ₹70
  *Traditional soft Indian flatbread baked in a tandoor.*
- **Tandoori Roti**: ₹50
  *Whole wheat bread cooked in a traditional clay oven.*
- **Butter Tandoori Roti**: ₹60
  *Tandoori roti finished with a layer of melted butter.*
- **Roomali Roti**: ₹70
  *Thin, soft handkerchief-style bread served fresh.*
- **Steamed Basmati Rice**: ₹350
  *Premium long-grain basmati rice steamed to perfection.*

### Page 20: Desserts
- **Qubani Ka Meetha**: ₹250
  *Classic Hyderabadi apricot dessert served with cream.*
- **Double Ka Meetha**: ₹250
  *Traditional Hyderabadi bread pudding flavored with saffron and nuts.*
- **Nawaabi Badami Kheer**: ₹320
  *Rich almond-flavored kheer served in an earthen pot.*
- **Apricot Delight**: ₹320
  *A rich and creamy dessert layered with stewed apricots, soft sponge cake, fresh cream, and crunchy dry fruits — served chilled in signature style.*
- **Cream Cheese Kunafa**: ₹360
  *Crispy kunafa layered with rich cream cheese.*

### Page 21: The Nawaabs Special Icecream
- **Icecream of Your Choice**: ₹220
  *Choice of premium ice cream flavors served chilled and refreshing.*
- **Fruit Salad with Ice Cream**: ₹310
  *Fresh seasonal fruits topped with creamy ice cream and sweet delights.*
- **Qubanin Ka Meetha with Icecream**: ₹310
  *Traditional Hyderabadi apricot dessert served with rich ice cream.*
- **Chef Special Icecream**: ₹310
  *Signature chef-crafted ice cream dessert with indulgent flavors.*
- **Midnight Beauty**: ₹350
  *A luxurious ice cream creation layered with rich flavors and sweetness.*
- **Tuty Fruity**: ₹310
  *Classic fruity ice cream dessert loaded with colorful candied fruits.*

### Page 22 & 23: Mocktails
*All mocktail items are priced at **₹310***
- **Zesty Ginger Bloom**: 15 ml fresh ginger juice (or muddled fresh ginger), 60 ml pomegranate juice (adds rich color + tangy), 10 ml fresh lime juice, 15 ml honey or date syrup (Middle Eastern touch), 90 ml Sprite, ice cubes.
- **Saffron Breeze**: 30 ml saffron-infused water, 40 ml orange juice, 20 ml rose water, 10 ml fresh ginger juice, 15 ml honey-cardamom syrup, 60 ml soda water, and crushed ice.
- **Passion Mirage Fizz**: 15 ml passion fruit syrup, 6-8 lemon chunks, 6-8 mint leaves, 5-6 green cardamom pods, apple juice, 10 ml fresh ginger juice, 60 ml tonic water, and an optional splash of soda or Sprite.
- **Paradise Mango Majlis**: Mango pulp/puree (preferably Alphonso), 60 ml hung curd/Greek yogurt, 50 ml saffron-infused fresh cream, 5 ml rose water, 5 ml date syrup (or to taste), and soda on top.
- **VSOB**: 90 ml orange juice, 90 ml cranberry juice, 15 ml peach Monin syrup, 5-10 ml orange crush, 15 ml lime juice, and ice cubes.
- **Apple Zing Fizz**: 100 ml apple juice (clear), 4-5 lemon chunks, 10 ml ginger juice or fresh ginger, 6-8 mint leaves, crushed ice as needed, and an apple slice with a mint sprig for garnish.
- **Cranberry Kiss**: 90 ml cranberry juice, 10 ml strawberry crush, 5-10 ml triple sec monin, 6 lemon chunks, 6 mint leaves, 50 ml Sprite and ice cubes.
- **Orange De Passion**: 90 ml orange juice, 10 ml orange crush, 10 ml passionfruit monin, 20 ml lime juice, ice cubes and Sprite.
- **Honeymoon Suit**: 60 ml blueberry crush, 15 ml strawberry crush, 5-6 lemon chunks, 5-6 mint leaves, ice cubes, equal part of soda and Sprite.
- **Kiwi Elderflower Blast**: 60 ml kiwi crush, 10 ml elderflower monin syrup, 10-12 mint leaves, 20 ml lemon juice, ice cubes, soda and Sprite.
- **Ocean Of Noor**: 10 ml pineapple crush, 20 ml pineapple juice, 15 ml lime juice, 15 ml blue curacao syrup, 5-6 lemon chunks, 5-6 mint leaves, coconut powder, ice cubes, soda and Sprite.

### Page 24: Our Branches (Back Cover)
- List of branches matching the current `lib/data/branches.ts`:
  - Gachibowli
  - Gachibowli, Financial district
  - Near AIG Hospital Gachibowli
  - Banjara Hills
  - Dilsukhnagar

---

## 🛠️ Next Steps & Action Plan

To ensure the website shows the correct menu as per the owner's PDF menu images:
1. **Update Categories Structure**: Map the visual categories into structured JSON groups inside `lib/data/menu.ts`.
2. **Add Complete Items List**: Enter all the authentic dishes, detailed descriptions, and exact pricing.
3. **Set Vegetarian and Featured Flags**: Set the vegetarian and signature dish markers according to the actual menu.
4. **Mocktails & Soups Integration**: Properly format items that have multi-pricing options (like Half/Full for Mutton Marag, or Veg/Non-Veg for Soups) so the frontend displays them correctly.
