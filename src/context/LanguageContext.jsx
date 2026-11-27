import React, { createContext, useContext, useState, useEffect } from 'react';

export const translations = {
  en: {
    langName: 'English',
    nav: {
      home: 'Home',
      about: 'About Heritage',
      products: 'Products',
      contact: 'Contact Us',
      orderWhatsApp: 'Order on WhatsApp',
      tagline: 'AUTHENTIC MASALA'
    },
    home: {
      badge: 'Geographical Indication (GI) Registered • Kandhamal, Odisha',
      slogans: [
        { line1: 'Har Chutki Mein', line2: 'Swarnim Mehek' },
        { line1: 'Sacred Soil.', line2: 'Unbroken Purity.' },
        { line1: 'Ancient Stone-Pounded.', line2: 'Royal Aroma.' }
      ],
      description: 'Directly harvested from the sacred, mineral-dense soils of the Eastern Ghats. Cold stone-pounded (Kuta Masala) in micro-batches to safeguard natural volatile aromatics and medicinal curcumin.',
      exploreBtn: 'Explore Our Spices',
      whatsappBtn: 'Order on WhatsApp',
      metrics: {
        curcuminVal: '5.2%+',
        curcuminLabel: 'High Curcumin',
        giVal: 'GI #610',
        giLabel: 'Odisha Certified',
        heatVal: '<35°C',
        heatLabel: 'Cold Stone-Ground'
      },
      showcase: {
        floatingTag1: 'Kandhamal GI Certified',
        floatingTag2: 'Cold Stone Pounded <35°C',
        provenance: 'Single-Estate Provenance',
        tribalTag: 'Tribal Heritage Harvest',
        curcuminLabel: 'Curcuminoids',
        oilLabel: 'Volatile Oil',
        purityLabel: 'Purity Index',
        items: [
          {
            id: 'haldi',
            title: 'Kandhamal Haldi',
            badge: 'GI Tag #610',
            curcumin: '5.2%+',
            aromaScore: '98/100',
            volatileOil: '3.4%',
            harvest: 'Highland Tribals',
            color: '#F59E0B',
            img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80',
            desc: 'Deep amber-gold medicinal turmeric from 900m altitude. Cold stone-pounded under 35°C.'
          },
          {
            id: 'garam-masala',
            title: 'Royal Garam Masala',
            badge: '16 Whole Spices',
            curcumin: 'Temple Recipe',
            aromaScore: '96/100',
            volatileOil: '4.1%',
            harvest: 'Slow Sun-Cured',
            color: '#D97706',
            img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
            desc: 'Vedic master blend of whole green cardamom, star anise, mace, nutmeg, and roasted cloves.'
          },
          {
            id: 'chilli',
            title: 'Kandhamal Sun Chilli',
            badge: 'Zero Sudan Red',
            curcumin: 'Natural Heat',
            aromaScore: '92/100',
            volatileOil: '2.8%',
            harvest: 'Naturally Smoked',
            color: '#DC2626',
            img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
            desc: 'Sun-cured on woven bamboo mats in the hills. Rich smoky warmth with zero chemical colorants.'
          }
        ]
      },
      credentials: {
        tag: 'The Sovereign Standard',
        title: 'Purity That Represents India Worldwide',
        cards: [
          {
            title: 'GI-Tagged Kandhamal Terroir',
            desc: 'Registered under Geographical Indication Registry No. 610. Cultivated in chemical-free tribal mountain soils with over 5.2% natural curcumin.'
          },
          {
            title: 'Low-Temperature Stone Pounding',
            desc: 'Industrial high-RPM pulverizers exceed 80°C, stripping spices of delicate volatile oils. Our traditional slow stone-pounding stays below 35°C.'
          },
          {
            title: 'Zero Chemical Adulteration',
            desc: 'Export-grade purity verified: free from lead chromate, chalk, starch, Sudan Red, or synthetic dyes. 100% natural and trademarked.'
          }
        ]
      },
      productsSection: {
        tag: 'Hand-Pounded Collection',
        title: 'Our Signature Spices',
        orderBtn: 'Order',
        items: [
          {
            name: 'Kandhamal Haldi (Turmeric)',
            tagline: 'GI-Tagged • 5.2% High Curcumin',
            desc: 'Golden medicinal turmeric harvested from organic tribal soil in the Eastern Ghats. Cold stone-pounded for peak aroma and health potency.',
            badge: 'GI Tag #610',
            price: '₹140',
            weight: '200g',
            img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'Royal Shrikhetra Garam Masala',
            tagline: '16 Sacred Whole Spices',
            desc: 'Ancient temple blend of green cardamom, star anise, mace, cinnamon, and cloves. Cold-crushed to preserve delicate fragrant esters.',
            badge: 'Signature Blend',
            price: '₹180',
            weight: '150g',
            img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'Smoked Sun-Cured Red Chilli',
            tagline: 'Natural Deep Red • Medium Heat',
            desc: 'Slow sun-cured on woven bamboo mats in the hills. Naturally rich in aroma with zero artificial coloring agents or Sudan Red.',
            badge: 'Zero Additives',
            price: '₹130',
            weight: '200g',
            img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'Native Aromatic Coriander (Dhaniya)',
            tagline: 'Small Seed • High Essential Oil',
            desc: 'Indigenous small-seed coriander with citrus-bright notes. Cold-crushed to bring unmatched depth and aroma to home curries.',
            badge: 'Heritage Crop',
            price: '₹110',
            weight: '200g',
            img: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=700&q=80'
          }
        ]
      },
      exportBanner: {
        tag: 'Domestic Delivery & International Export Inquiries',
        title: 'Bring Sacred Odisha Aroma into Your Kitchen',
        desc: 'Connect directly with our dispatch team on WhatsApp for retail packs, gift combos, or international bulk export documentation.',
        whatsappBtn: 'Direct Order on WhatsApp',
        aboutBtn: 'Explore Our Heritage Story'
      }
    },
    about: {
      badge: 'SACRED TERROIR & TRIBAL HERITAGE',
      title: 'The Sovereign Legacy of',
      titleHighlight: 'Kandhamal Spices',
      subtitle: 'Where cloud-covered 900-meter Eastern Ghats rainforests, sacred Vedic stone-pounding, and 1,200+ indigenous tribal families unite to produce export-grade unadulterated spices.',
      expeditionTitle: 'Three Sacred Pillars of Our Purity',
      expeditionSubtitle: 'Explore how unadulterated spice travels from misty valleys to your kitchen.',
      pillar1Tag: 'Elevation: 900 Meters',
      pillar1Title: 'Highland Sacred Terroir',
      pillar1Desc: 'Nourished exclusively by pristine mountain rain streams and mineral-dense red laterite soil in Kandhamal foggy valleys. This yields world-record 5.2%+ natural curcumin with rich earthy fragrance.',
      pillar2Tag: '1,200+ Indigenous Farmers',
      pillar2Title: 'Tribal Guardians & Fair Trade',
      pillar2Desc: 'Direct ethical partnership with Kui and Dongria tribal families. By eliminating middlemen, we honor centuries of chemical-free regenerative farming and ensure farm-fresh provenance.',
      pillar3Tag: 'Frictionless Milling (<35°C)',
      pillar3Title: 'Ancient Vedic Stone-Pounding',
      pillar3Desc: 'Commercial metal mills run at 80°C, scorching delicate volatile oils. We crush our spices using slow stone pestles under 35°C, sealing in therapeutic terpenes and royal aroma.',
      processTag: 'The Pure Journey',
      processHeading: 'The 4-Step Parampara from Soil to Savor',
      processSub: 'Zero shortcuts, zero synthetic additives, and zero compromise.',
      step1Num: '01',
      step1Title: 'Winter Organic Harvest',
      step1Desc: 'Hand-dug mature rhizomes harvested by tribal elders during the cold misty Kandhamal mornings.',
      step2Num: '02',
      step2Title: 'Bamboo Solar Curing',
      step2Desc: 'Slow dried for 14-21 days on clean mountain bamboo mats under open sun, without sulfur fumes.',
      step3Num: '03',
      step3Title: 'Cold Stone Pounding',
      step3Desc: 'Coarse mortar-style stone pounding keeping temperatures strictly below 35°C to preserve aroma.',
      step4Num: '04',
      step4Title: 'Aroma-Lock Multi-Layer Foil',
      step4Desc: 'Sealed immediately into oxygen-barrier, light-impervious pouches to preserve fresh garden essence.',
      faqTag: 'Transparency & Trust',
      faqHeading: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'Why is Kandhamal Haldi internationally celebrated?',
          a: 'Kandhamal Turmeric holds official Geographical Indication (GI Tag #610). Grown organically in high-altitude misty valleys at 900m elevation, it yields 5.2%+ natural curcumin compared to just 2-3% in standard commercial varieties.'
        },
        {
          q: 'Do you add any artificial color, polish, or lead chromate?',
          a: 'Never. Every gram of Shrikhetra Gold Masala is 100% pure single-origin spice. We never add lead chromate polish, Sudan Red, starch fillers, or anti-caking agents.'
        },
        {
          q: 'How do you ship and what are the delivery timelines?',
          a: 'We ship domestic orders within 24 hours from Kandhamal and Puri. Express courier delivery reaches major metro cities in 2 to 4 business days.'
        },
        {
          q: 'Can we order custom bulk quantities for restaurants or export?',
          a: 'Yes, we provide wholesale commercial packaging (5kg to 25kg sacks) with complete laboratory batch certificates for hotels, restaurants, and export clients.'
        }
      ],
      closingQuote: 'Har Chutki Mein Swarnim Mehek — Sacred Purity for Every Indian Kitchen.'
    },
    products: {
      badge: 'ROYAL KANDHAMAL COLLECTION',
      title: 'Export-Grade Single-Estate Spices',
      subtitle: 'Cold stone-ground below 38°C to retain natural volatile curcumin oils, sacred aroma, and deep sunlit color.',
      giCertified: 'GI Tag #610',
      curcuminStandard: '5.2% – 5.8% Curcumin',
      zeroChemicals: 'Zero Chemical Polish',
      stoneMilling: 'Cold Stone Ground',
      orderWhatsApp: 'Order Now',
      viewSpecs: 'View Details & Lab Specs'
    },
    contact: {
      badge: 'DIRECT CONTACT DESK',
      title: 'Get in Touch with',
      titleHighlight: 'Shrikhetra Gold',
      subtitle: 'Have questions about our single-estate spices, retail home deliveries, or bulk commercial export inquiries? Connect directly with our team.',
      instantTitle: 'Direct Communication Hub',
      liveDispatch: 'Live Dispatch Desk',
      formTitle: 'Send a Direct Message',
      formSubtitle: 'Fill out your requirements to generate an instant WhatsApp dispatch message.',
      nameLabel: 'Full Name *',
      phoneLabel: 'Phone / WhatsApp *',
      cityLabel: 'Delivery City *',
      typeLabel: 'Inquiry Category',
      typeRetail: 'Retail Order (Home Kitchen)',
      typeWholesale: 'Wholesale & Bulk Supply',
      typeDistributor: 'Distributorship & Retailers',
      typeCatering: 'Hotel / Restaurant Catering',
      messageLabel: 'Your Requirement / Product List',
      submitBtn: 'Send Order via WhatsApp',
      submittedMsg: 'Inquiry prepared! WhatsApp is opening with your details.'
    },
    socialBot: {
      badge: 'Follow & Connect',
      sub: 'Official handles for farm videos, recipes & live dispatch',
      waLabel: 'WhatsApp Chat',
      waSub: '+91 93486 78951 • Instant reply',
      ytLabel: 'YouTube Channel',
      ytSub: '@LuckySinghjourney • Watch Heritage Stories',
      igLabel: 'Instagram Feed',
      igSub: '@shrikhetragoldmasala51 • Daily updates'
    }
  },

  hi: {
    langName: 'हिंदी',
    nav: {
      home: 'होम',
      about: 'विरासत',
      products: 'उत्पाद',
      contact: 'संपर्क करें',
      orderWhatsApp: 'व्हाट्सएप पर ऑर्डर करें',
      tagline: 'असली मसाले'
    },
    home: {
      badge: 'भौगोलिक संकेतक (GI) पंजीकृत • कंधमाल, ओडिशा',
      slogans: [
        { line1: 'हर चुटकी में', line2: 'स्वर्णिम महक' },
        { line1: 'पवित्र मिट्टी।', line2: 'अटूट शुद्धता।' },
        { line1: 'पारंपरिक पत्थर-कुटा।', line2: 'शाही सुगंध।' }
      ],
      description: 'पूर्वी घाट की पवित्र और खनिज-समृद्ध मिट्टी से सीधे आपके घर तक। धीमी गति से सिलबट्टा-शैली में कुटे (कुटा मसाला) ताकि प्राकृतिक सुगंध और औषधीय करक्यूमिन पूरी तरह सुरक्षित रहे।',
      exploreBtn: 'हमारे मसाले देखें',
      whatsappBtn: 'व्हाट्सएप पर ऑर्डर करें',
      metrics: {
        curcuminVal: '5.2%+',
        curcuminLabel: 'उच्च करक्यूमिन',
        giVal: 'GI #610',
        giLabel: 'ओडिशा प्रमाणित',
        heatVal: '<35°C',
        heatLabel: 'शीत पत्थर-कुटाई'
      },
      showcase: {
        floatingTag1: 'कंधमाल GI प्रमाणित',
        floatingTag2: 'शीत पत्थर कुटा <35°C',
        provenance: 'एकल-खेत मूल उत्पत्ति',
        tribalTag: 'आदिवासी विरासत फसल',
        curcuminLabel: 'करक्यूमिनॉइड्स',
        oilLabel: 'सुगंधित तेल',
        purityLabel: 'शुद्धता सूचकांक',
        items: [
          {
            id: 'haldi',
            title: 'कंधमाल हल्दी',
            badge: 'GI टैग #610',
            curcumin: '5.2%+',
            aromaScore: '98/100',
            volatileOil: '3.4%',
            harvest: 'पहाड़ी आदिवासी',
            color: '#F59E0B',
            img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80',
            desc: '900 मीटर ऊंचाई की प्राकृतिक औषधीय हल्दी। 35°C से कम तापमान पर सिलबट्टा शैली में कुटी हुई।'
          },
          {
            id: 'garam-masala',
            title: 'शाही गरम मसाला',
            badge: '16 साबुत मसाले',
            curcumin: 'मंदिर की विधि',
            aromaScore: '96/100',
            volatileOil: '4.1%',
            harvest: 'धूप में सुखाया',
            color: '#D97706',
            img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
            desc: 'हरी इलायची, चक्रफूल, जावित्री, जायफल और भुनी लौंग का वैदिक शाही मिश्रण।'
          },
          {
            id: 'chilli',
            title: 'कंधमाल लाल मिर्च',
            badge: 'शून्य मिलावटी रंग',
            curcumin: 'प्राकृतिक तीखापन',
            aromaScore: '92/100',
            volatileOil: '2.8%',
            harvest: 'प्राकृतिक धूप में सूखी',
            color: '#DC2626',
            img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
            desc: 'पहाड़ों में बांस की चटाइयों पर धूप में सुखाई गई। बिना किसी कृत्रिम रंग के प्राकृतिक गहरा लाल रंग।'
          }
        ]
      },
      credentials: {
        tag: 'शाही मानक',
        title: 'शुद्धता जो दुनिया भर में भारत का प्रतिनिधित्व करती है',
        cards: [
          {
            title: 'GI-पंजीकृत कंधमाल क्षेत्र',
            desc: 'भौगोलिक संकेतक रजिस्ट्री संख्या 610 के तहत पंजीकृत। 5.2% से अधिक प्राकृतिक करक्यूमिन युक्त रसायन-मुक्त मिट्टी।'
          },
          {
            title: 'धीमी शीत पत्थर-कुटाई',
            desc: 'व्यावसायिक मिलें 80°C से ऊपर गर्म होती हैं जिससे खुशबूदार तेल जल जाते हैं। हमारी पारंपरिक कुटाई 35°C से नीचे रहती है।'
          },
          {
            title: 'शून्य रासायनिक मिलावट',
            desc: 'निर्यात-स्तर की शुद्धता: लेड क्रोमेट, चाक, स्टार्च या सूडान लाल रंग से पूर्णतः मुक्त। 100% प्राकृतिक।'
          }
        ]
      },
      productsSection: {
        tag: 'पारंपरिक कुटा संग्रह',
        title: 'हमारे प्रमुख मसाले',
        orderBtn: 'ऑर्डर करें',
        items: [
          {
            name: 'कंधमाल हल्दी पाउडर',
            tagline: 'GI-टैग • 5.2% उच्च करक्यूमिन',
            desc: 'पूर्वी घाट की जैविक आदिवासी मिट्टी से संकलित। अधिकतम औषधीय शक्ति और सुगंध के लिए धीमी गति से कुटी हुई।',
            badge: 'GI टैग #610',
            price: '₹140',
            weight: '200g',
            img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'रॉयल श्रीक्षेत्र गरम मसाला',
            tagline: '16 पवित्र साबुत मसाले',
            desc: 'प्राचीन मंदिर का गुप्त नुस्खा। इलायची, चक्रफूल, जावित्री और दालचीनी की प्राकृतिक खुशबू सुरक्षित।',
            badge: 'हस्ताक्षर मिश्रण',
            price: '₹180',
            weight: '150g',
            img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'धूप में सूखी कंधमाल मिर्च',
            tagline: 'प्राकृतिक गहरा लाल • संतुलित तीखापन',
            desc: 'पहाड़ों में बांस पर धूप में सुखाई गई। बिना किसी कृत्रिम तेल या सूडान डाई के शुद्ध स्वाद।',
            badge: 'शून्य मिलावट',
            price: '₹130',
            weight: '200g',
            img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'देशी सुगंधित धनिया पाउडर',
            tagline: 'छोटे बीज • उच्च प्राकृतिक तेल',
            desc: 'ताजा सिट्रस सुगंध वाले देशी छोटे बीज। घर की करी और तरी में भरपूर स्वाद लाने के लिए कुटा हुआ।',
            badge: 'पारंपरिक फसल',
            price: '₹110',
            weight: '200g',
            img: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=700&q=80'
          }
        ]
      },
      exportBanner: {
        tag: 'घरेलू डिलीवरी और अंतर्राष्ट्रीय निर्यात पूछताछ',
        title: 'ओडिशा की पवित्र सुगंध अपनी रसोई में लाएं',
        desc: 'खुदरा पैक, पारिवारिक उपहार या अंतर्राष्ट्रीय थोक निर्यात के लिए सीधे हमारी टीम से व्हाट्सएप पर जुड़ें।',
        whatsappBtn: 'व्हाट्सएप पर सीधा ऑर्डर करें',
        aboutBtn: 'हमारी विरासत की कहानी पढ़ें'
      }
    },
    about: {
      badge: 'पवित्र मिट्टी और जनजातीय धरोहर',
      title: 'कंधमाल मसालों की',
      titleHighlight: 'शाही विरासत',
      subtitle: 'पूर्वी घाट के 900 मीटर ऊंचे धुंध भरे पर्वत, वैदिक शीत-कुटाई परंपरा और 1,200+ आदिवासी किसानों का अनूठा संगम।',
      expeditionTitle: 'शुद्धता के तीन पवित्र स्तंभ',
      expeditionSubtitle: 'जानें खेत से आपकी रसोई तक कैसे पहुंचता है असली मसाला।',
      pillar1Tag: 'ऊंचाई: 900 मीटर',
      pillar1Title: 'पहाड़ी पवित्र मिट्टी',
      pillar1Desc: 'कंधमाल की खनिज-समृद्ध लाल मिट्टी और वर्षा जल से पोषित। यह 5.2%+ प्राकृतिक करक्यूमिन और स्वर्णिम रंग प्रदान करता है।',
      pillar2Tag: '1,200+ आदिवासी किसान',
      pillar2Title: 'जनजातीय संरक्षक और निष्पक्ष व्यापार',
      pillar2Desc: 'कुई और डोंगरिया आदिवासी परिवारों से सीधा संपर्क। बिचौलियों को हटाकर पारंपरिक जैविक खेती को प्रोत्साहन।',
      pillar3Tag: 'शीत-कुटाई (<35°C)',
      pillar3Title: 'प्राचीन वैदिक शिला-कुटाई',
      pillar3Desc: 'तेज गति की मिलें सुगंधित तेलों को जला देती हैं। हमारी धीमी कुटाई 35°C से कम तापमान पर सभी गुणों को सुरक्षित रखती है।',
      processTag: 'पवित्र यात्रा',
      processHeading: 'खेत से थाली तक की 4-चरणीय परंपरा',
      processSub: 'शून्य मिलावट, शून्य रसायन और 100% प्रामाणिक।',
      step1Num: '01',
      step1Title: 'जैविक शीतकालीन कटाई',
      step1Desc: 'सर्दियों की धुंध भरी सुबह में आदिवासी किसानों द्वारा हाथ से चुनी गई गांठें।',
      step2Num: '02',
      step2Title: 'बांस पर प्राकृतिक धूप में सुखाना',
      step2Desc: 'बांस की चटाइयों पर 14-21 दिनों तक बिना सल्फर धूप में सुखाना।',
      step3Num: '03',
      step3Title: 'धीमी शिला-कुटाई',
      step3Desc: '35°C से कम तापमान पर पत्थरों से कुटाई ताकि वाष्पशील तेल नष्ट न हों।',
      step4Num: '04',
      step4Title: 'अरोमा-लॉक सुरक्षा पैकेजिंग',
      step4Desc: 'ताजगी और महक को सुरक्षित रखने के लिए बहुस्तरीय आधुनिक सीलिंग।',
      faqTag: 'पारदर्शिता और विश्वास',
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      faqs: [
        {
          q: 'कंधमाल हल्दी दुनिया भर में क्यों प्रसिद्ध है?',
          a: 'कंधमाल हल्दी को आधिकारिक जीआई टैग (#610) प्राप्त है। यह 900 मीटर ऊंचाई पर रसायनों के बिना उगाई जाती है और इसमें 5.2%+ करक्यूमिन होता है।'
        },
        {
          q: 'क्या इसमें कोई रंग या मिलावट होती है?',
          a: 'बिल्कुल नहीं। श्रीक्षेत्र गोल्ड का प्रत्येक ग्राम 100% शुद्ध है। हम कोई लेड क्रोमेट, स्टार्च या कृत्रिम रंग नहीं मिलाते।'
        },
        {
          q: 'डिलीवरी का समय क्या है?',
          a: 'हम 24 घंटे में डिस्पैच करते हैं। बड़े शहरों में 2 से 4 कार्य दिवसों में डिलीवरी हो जाती है।'
        },
        {
          q: 'क्या होटल या थोक ऑर्डर उपलब्ध हैं?',
          a: 'हाँ, हम लैब टेस्ट रिपोर्ट के साथ 5 किग्रा से 25 किग्रा के थोक पैक उपलब्ध कराते हैं।'
        }
      ],
      closingQuote: 'हर चुटकी में स्वर्णिम महक — हर भारतीय रसोई के लिए पवित्र शुद्धता।'
    },
    products: {
      badge: 'शाही कंधमाल संग्रह',
      title: 'निर्यात गुणवत्ता के शुद्ध मसाले',
      subtitle: '38°C से कम तापमान पर शीत-कुटाई द्वारा प्राकृतिक तेल और औषधीय गुणों से भरपूर।',
      giCertified: 'GI टैग #610',
      curcuminStandard: '5.2% – 5.8% करक्यूमिन',
      zeroChemicals: 'शून्य मिलावट',
      stoneMilling: 'शीत पत्थर-कुटाई',
      orderWhatsApp: 'ऑर्डर करें',
      viewSpecs: 'लैब रिपोर्ट देखें'
    },
    contact: {
      badge: 'सीधा संपर्क केंद्र',
      title: 'श्रीक्षेत्र गोल्ड से',
      titleHighlight: 'संपर्क करें',
      subtitle: 'शुद्ध मसालों, घरेलू ऑर्डर या थोक निर्यात के लिए हमारी टीम से सीधे जुड़ें।',
      instantTitle: 'त्वरित संचार केंद्र',
      liveDispatch: 'लाइव डिस्पैच डेस्क',
      formTitle: 'सीधा संदेश भेजें',
      formSubtitle: 'अपनी आवश्यकता दर्ज करें और तुरंत व्हाट्सएप संदेश तैयार करें।',
      nameLabel: 'पूरा नाम *',
      phoneLabel: 'फोन / व्हाट्सएप *',
      cityLabel: 'शहर *',
      typeLabel: 'पूछताछ का प्रकार',
      typeRetail: 'घरेलू उपयोग (1-5 किग्रा)',
      typeWholesale: 'थोक एवं व्यावसायिक आपूर्ति',
      typeDistributor: 'वितरक एवं रिटेलर',
      typeCatering: 'होटल एवं कैटरिंग',
      messageLabel: 'मसालों का विवरण',
      submitBtn: 'व्हाट्सएप पर भेजें',
      submittedMsg: 'जानकारी तैयार है! व्हाट्सएप खुल रहा है।'
    },
    socialBot: {
      badge: 'जुड़ें और फॉलो करें',
      sub: 'फार्म वीडियो, रेसिपी और लाइव डिस्पैच के लिए ऑफिशियल हैंडल्स',
      waLabel: 'व्हाट्सएप चैट',
      waSub: '+91 93486 78951 • तुरंत जवाब',
      ytLabel: 'यूट्यूब चैनल',
      ytSub: '@LuckySinghjourney • हमारी यात्रा देखें',
      igLabel: 'इंस्टाग्राम',
      igSub: '@shrikhetragoldmasala51 • दैनिक अपडेट'
    }
  },

  or: {
    langName: 'ଓଡ଼ିଆ',
    nav: {
      home: 'ମୂଳପୃଷ୍ଠା',
      about: 'ଆମ ଐତିହ୍ୟ',
      products: 'ଉତ୍ପାଦ ସମୂହ',
      contact: 'ଯୋଗାଯୋଗ',
      orderWhatsApp: 'ହ୍ୱାଟ୍ସଆପ୍ ଅର୍ଡର',
      tagline: 'ଖାଣ୍ଟି ଓଡ଼ିଆ ମସଲା'
    },
    home: {
      badge: 'ଜି.ଆଇ. (GI) ଟ୍ୟାଗ୍ ମାନ୍ୟତାପ୍ରାପ୍ତ • କନ୍ଧମାଳ, ଓଡ଼ିଶା',
      slogans: [
        { line1: 'ହର ଚୁଟକି ମେଁ', line2: 'ସ୍ୱର୍ଣ୍ଣିମ ମହକ' },
        { line1: 'ପବିତ୍ର ମାଟି।', line2: 'ଅତୁଟ ଶୁଦ୍ଧତା।' },
        { line1: 'ପାରମ୍ପରିକ କୁଟା।', line2: 'ରାଜକୀୟ ସୁଗନ୍ଧ।' }
      ],
      description: 'ପୂର୍ବଘାଟ ପର୍ବତମାଳାର ପବିତ୍ର ଓ ଖଣିଜ-ସମୃଦ୍ଧ ମାଟିରୁ ସଂଗୃହୀତ। ପାରମ୍ପରିକ ଢିଙ୍କି-କୁଟା (କୁଟା ମସଲା) ପଦ୍ଧତିରେ ପ୍ରସ୍ତୁତ, ଯାହା ପ୍ରାକୃତିକ ସୁଗନ୍ଧ ଏବଂ ଔଷଧୀୟ କରକ୍ୟୁମିନକୁ ସୁରକ୍ଷିତ ରଖେ।',
      exploreBtn: 'ମସଲା ତାଲିକା ଦେଖନ୍ତୁ',
      whatsappBtn: 'ହ୍ୱାଟ୍ସଆପ୍ ରେ ଅର୍ଡର କରନ୍ତୁ',
      metrics: {
        curcuminVal: '୫.୨%+',
        curcuminLabel: 'ପ୍ରାକୃତିକ କରକ୍ୟୁମିନ୍',
        giVal: 'GI #୬୧୦',
        giLabel: 'ଓଡ଼ିଶା ପ୍ରମାଣିତ',
        heatVal: '<୩୫°C',
        heatLabel: 'ଥଣ୍ଡା ଢିଙ୍କି କୁଟା'
      },
      showcase: {
        floatingTag1: 'କନ୍ଧମାଳ GI ପ୍ରମାଣିତ',
        floatingTag2: 'ଢିଙ୍କି କୁଟା <୩୫°C',
        provenance: 'ସ୍ୱତନ୍ତ୍ର ଜୈବିକ ଚାଷଜମି',
        tribalTag: 'ଆଦିବାସୀ ପାରମ୍ପରିକ ଅମଳ',
        curcuminLabel: 'କରକ୍ୟୁମିନଏଡ୍',
        oilLabel: 'ସୁଗନ୍ଧିତ ତୈଳ',
        purityLabel: 'ଶୁଦ୍ଧତା ସୂଚକାଙ୍କ',
        items: [
          {
            id: 'haldi',
            title: 'କନ୍ଧମାଳ ହଳଦୀ',
            badge: 'GI ଟ୍ୟାଗ୍ #୬୧୦',
            curcumin: '୫.୨%+',
            aromaScore: '୯୮/୧୦୦',
            volatileOil: '୩.୪%',
            harvest: 'ପାହାଡ଼ିଆ ଆଦିବାସୀ',
            color: '#F59E0B',
            img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80',
            desc: '୯୦୦ ମିଟର ଉଚ୍ଚତାର ପ୍ରାକୃତିକ ଔଷଧୀୟ ହଳଦୀ। ୩୫ ଡିଗ୍ରୀରୁ କମ୍ ତାପମାତ୍ରାରେ ପଥରରେ କୁଟା।'
          },
          {
            id: 'garam-masala',
            title: 'ରାଜକୀୟ ଗରମ ମସଲା',
            badge: '୧୬ଟି ଗୋଟା ମସଲା',
            curcumin: 'ମନ୍ଦିର ପରମ୍ପରା',
            aromaScore: '୯୬/୧୦୦',
            volatileOil: '୪.୧%',
            harvest: 'ଖରାରେ ଶୁଖା',
            color: '#D97706',
            img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
            desc: 'ଗୁଜୁରାତି, ତାରାଫୁଲ, ଜୟିତ୍ରୀ, ଜାଇଫଳ ଏବଂ ଭଜା ଲବଙ୍ଗର ପବିତ୍ର ବୈଦିକ ମିଶ୍ରଣ।'
          },
          {
            id: 'chilli',
            title: 'କନ୍ଧମାଳ ଖରା-ଶୁଖା ଲଙ୍କା',
            badge: 'କୃତ୍ରିମ ରଙ୍ଗ ମୁକ୍ତ',
            curcumin: 'ପ୍ରାକୃତିକ ଝାଲ',
            aromaScore: '୯୨/୧୦୦',
            volatileOil: '୨.୮%',
            harvest: 'ପ୍ରାକୃତିକ ଖରା ଶୁଖା',
            color: '#DC2626',
            img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
            desc: 'ବାଉଁଶ ଚଟେଇରେ ଖରାରେ ଶୁଖାଯାଇଥିବା ଖାଣ୍ଟି ଲାଲ ଲଙ୍କା। କୌଣସି କୃତ୍ରିମ ରଙ୍ଗ କିମ୍ବା ତେଲ ବିନା।'
          }
        ]
      },
      credentials: {
        tag: 'ରାଜକୀୟ ମାନଦଣ୍ଡ',
        title: 'ଶୁଦ୍ଧତା ଯାହା ସମଗ୍ର ବିଶ୍ୱରେ ଓଡ଼ିଶାର ପ୍ରତିନିଧିତ୍ୱ କରେ',
        cards: [
          {
            title: 'GI-ମାନ୍ୟତାପ୍ରାପ୍ତ କନ୍ଧମାଳ ମାଟି',
            desc: 'ଭୌଗୋଳିକ ସଂକେତ ରେଜିଷ୍ଟ୍ରି ନଂ ୬୧୦ ଅଧୀନରେ ପଞ୍ଜୀକୃତ। ୫.୨% ରୁ ଅଧିକ ପ୍ରାକୃତିକ କରକ୍ୟୁମିନ ଯୁକ୍ତ ଜୈବିକ ମାଟି।'
          },
          {
            title: 'କମ୍ ତାପମାତ୍ରାରେ ଢିଙ୍କି କୁଟା',
            desc: 'ବ୍ୟବସାୟିକ ମିଲ୍ ୮୦°C ରୁ ଅଧିକ ଗରମ ହୋଇ ତେଲ ନଷ୍ଟ କରେ। ଆମର ପାରମ୍ପରିକ କୁଟା ୩୫°C ତଳେ ରହି ସୁଗନ୍ଧ ବଜାୟ ରଖେ।'
          },
          {
            title: 'ଶୂନ ରାସାୟନିକ ଅପମିଶ୍ରଣ',
            desc: 'ରପ୍ତାନି ମାନର ଶୁଦ୍ଧତା: ସୀସା କ୍ରୋମେଟ, ଖଡ଼ି, କିମ୍ବା କୃତ୍ରିମ ରଙ୍ଗରୁ ସମ୍ପୂର୍ଣ୍ଣ ମୁକ୍ତ। ୧୦୦% ପ୍ରାକୃତିକ।'
          }
        ]
      },
      productsSection: {
        tag: 'ଢିଙ୍କି କୁଟା ସଂଗ୍ରହ',
        title: 'ଆମର ପ୍ରମୁଖ ମସଲା ସମୂହ',
        orderBtn: 'ଅର୍ଡର କରନ୍ତୁ',
        items: [
          {
            name: 'କନ୍ଧମାଳ ହଳଦୀ ଗୁଣ୍ଡ',
            tagline: 'GI-ଟ୍ୟାଗ୍ • ୫.୨% ଉଚ୍ଚ କରକ୍ୟୁମିନ୍',
            desc: 'କନ୍ଧମାଳ ଜଙ୍ଗଲ ମାଟିରୁ ସଂଗୃହୀତ। ସର୍ବାଧିକ ଔଷଧୀୟ ଗୁଣ ଓ ଗନ୍ଧ ବଜାୟ ରଖିବା ପାଇଁ ଧୀମା କୁଟା।',
            badge: 'GI ଟ୍ୟାଗ୍ #୬୧୦',
            price: '₹୧୪୦',
            weight: '୨୦୦ ଗ୍ରାମ୍',
            img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'ଶ୍ରୀକ୍ଷେତ୍ର ରାଜକୀୟ ଗରମ ମସଲା',
            tagline: '୧୬ଟି ପବିତ୍ର ଗୋଟା ମସଲା',
            desc: 'ପୁରୀ ମନ୍ଦିର ଡାଲମା ପରମ୍ପରାରେ ପ୍ରସ୍ତୁତ। ଗୁଜୁରାତି, ଲବଙ୍ଗ ଓ ଜୟିତ୍ରୀର ପ୍ରାକୃତିକ ସୁଗନ୍ଧ ସୁରକ୍ଷିତ।',
            badge: 'ସିଗ୍ନେଚର୍ ବ୍ଲେଣ୍ଡ',
            price: '₹୧୮୦',
            weight: '୧୫୦ ଗ୍ରାମ୍',
            img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'ଖରାରେ ଶୁଖା କନ୍ଧମାଳ ଲଙ୍କା',
            tagline: 'ପ୍ରାକୃତିକ ଗାଢ଼ ଲାଲ • ମଧ୍ୟମ ଝାଲ',
            desc: 'ବାଉଁଶ ଚଟେଇରେ ସୂର୍ଯ୍ୟ କିରଣରେ ଶୁଖା। କୌଣସି କୃତ୍ରିମ ସୁଦାନ ରେଡ୍ ରଙ୍ଗ ନାହିଁ।',
            badge: '୧୦୦% ବିଶୁଦ୍ଧ',
            price: '₹୧୩୦',
            weight: '୨୦୦ ଗ୍ରାମ୍',
            img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'ଦେଶୀ ସୁଗନ୍ଧିତ ଧନିଆ ଗୁଣ୍ଡ',
            tagline: 'ଛୋଟ ମଞ୍ଜି • ଅଧିକ ପ୍ରାକୃତିକ ତେଲ',
            desc: 'ପାରମ୍ପରିକ ଛୋଟ ଦେଶୀ ଧନିଆ। ତରକାରୀରେ ଅନନ୍ୟ ସ୍ୱାଦ ଓ ବାସ୍ନା ଆଣିବା ପାଇଁ ଥଣ୍ଡା ପଦ୍ଧତିରେ କୁଟା।',
            badge: 'ଐତିହ୍ୟ ଫସଲ',
            price: '₹୧୧୦',
            weight: '୨୦୦ ଗ୍ରାମ୍',
            img: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=700&q=80'
          }
        ]
      },
      exportBanner: {
        tag: 'ସମଗ୍ର ଭାରତରେ ବିତରଣ ଏବଂ ବିଦେଶ ରପ୍ତାନି',
        title: 'ପବିତ୍ର ଓଡ଼ିଶା ମସଲାର ମହକ ଆପଣଙ୍କ ରସୋଇରେ',
        desc: 'ଖୁଚୁରା ପ୍ୟାକେଟ୍ କିମ୍ବା ବ୍ୟାବସାୟିକ ରପ୍ତାନି ପାଇଁ ହ୍ୱାଟ୍ସଆପ୍ ରେ ଆମ ଟିମ୍ ସହ ସିଧାସଳଖ ଯୋଗାଯୋଗ କରନ୍ତୁ।',
        whatsappBtn: 'ହ୍ୱାଟ୍ସଆପ୍ ରେ ସିଧାସଳଖ ଅର୍ଡର',
        aboutBtn: 'ଆମ ଐତିହ୍ୟ କାହାଣୀ ପଢ଼ନ୍ତୁ'
      }
    },
    about: {
      badge: 'ପବିତ୍ର ମାଟି ଓ ଆଦିବାସୀ ପରମ୍ପରା',
      title: 'କନ୍ଧମାଳ ମସଲାର',
      titleHighlight: 'ରାଜକୀୟ ଐତିହ୍ୟ',
      subtitle: 'ପୂର୍ବଘାଟ ପର୍ବତମାଳାର ୯୦୦ ମିଟର ଉଚ୍ଚତା, ବୈଦିକ ଶିଳ-କୁଟା ପ୍ରଣାଳୀ ଏବଂ ୧,୨୦୦+ ଆଦିବାସୀ ଚାଷୀଙ୍କ ପବିତ୍ର ପରିଶ୍ରମ।',
      expeditionTitle: 'ଶୁଦ୍ଧତାର ତିନୋଟି ପବିତ୍ର ସ୍ତମ୍ଭ',
      expeditionSubtitle: 'ଜାଣନ୍ତୁ କିଆରୀରୁ ଆପଣଙ୍କ ରସୋଇଘର ପର୍ଯ୍ୟନ୍ତ କିପରି ପହଞ୍ଚେ ଖାଣ୍ଟି ମସଲା।',
      pillar1Tag: 'ଉଚ୍ଚତା: ୯୦୦ ମିଟର',
      pillar1Title: 'ପାହାଡ଼ିଆ ପବିତ୍ର ଲାଲ ମାଟି',
      pillar1Desc: 'କନ୍ଧମାଳର ପ୍ରାକୃତିକ ଝରଣା ପାଣି ଓ ଖଣିଜ ଭରା ଲାଲ ମାଟି। ଏହା ହଳଦୀକୁ ଦିଏ ୫.୨%+ କରକ୍ୟୁମିନ ଏବଂ ଗାଢ଼ ସୁନେଲି ରଙ୍ଗ।',
      pillar2Tag: '୧,୨୦୦+ ଆଦିବାସୀ ପରିବାର',
      pillar2Title: 'ଆଦିବାସୀ ସଂରକ୍ଷକ ଓ ନ୍ୟାଯ୍ୟ ମୂଲ୍ୟ',
      pillar2Desc: 'କୁଇ ଏବଂ ଡଙ୍ଗରିଆ ଆଦିବାସୀ ଚାଷୀଙ୍କ ସହ ସିଧାସଳଖ ଭାଗିଦାରୀ। ମଧ୍ୟସ୍ଥିମାନଙ୍କୁ ହଟାଇ ପାରମ୍ପରିକ ପ୍ରାକୃତିକ ଚାଷକୁ ସୁରକ୍ଷା।',
      pillar3Tag: 'ମନ୍ଥର କୁଟା (<୩୫°C)',
      pillar3Title: 'ପ୍ରାଚୀନ ବୈଦିକ ଶିଳ-କୁଟା',
      pillar3Desc: 'ଦ୍ରୁତଗାମୀ ମିଲ୍ ତେଲକୁ ଜାଳିଦିଏ। ଆମର ମନ୍ଥର ଶିଳ କୁଟା ପଦ୍ଧତି ୩୫°C ତଳେ ରହି ସୁଗନ୍ଧ ଓ ଔଷଧୀୟ ଗୁଣ ରକ୍ଷା କରେ।',
      processTag: 'ପବିତ୍ର ଯାତ୍ରା',
      processHeading: 'ମାଟିରୁ ମହକ ପର୍ଯ୍ୟନ୍ତ ୪-ପର୍ଯ୍ୟାୟ ପରମ୍ପରା',
      processSub: 'କୌଣସି ଅପମିଶ୍ରଣ ନାହିଁ, ୧୦୦% ଖାଣ୍ଟି ଓ ପ୍ରାକୃତିକ।',
      step1Num: '୦୧',
      step1Title: 'ଜୈବିକ ଶୀତକାଳୀନ ଅମଳ',
      step1Desc: 'ଶୀତର କୁହୁଡ଼ି ଘେରା ସକାଳେ ଆଦିବାସୀ ଚାଷୀମାନଙ୍କ ଦ୍ୱାରା ହାତରେ ଅମଳ।',
      step2Num: '୦୨',
      step2Title: 'ବାଉଁଶ ଚଟେଇରେ ଖରା-ଶୁଖା',
      step2Desc: 'କୌଣସି ସଲଫର ଧୂଆଁ ବିନା ୧୪ ରୁ ୨୧ ଦିନ ଧରି ପ୍ରାକୃତିକ ଖରାରେ ଶୁଖାଯାଏ।',
      step3Num: '୦୩',
      step3Title: 'ଶିଳରେ ଧୀମା କୁଟା',
      step3Desc: '୩୫ ଡିଗ୍ରୀରୁ କମ୍ ତାପମାତ୍ରାରେ ଶିଳରେ କୁଟାଯାଏ ଯାହାଦ୍ୱାରା ସୁଗନ୍ଧ ନଷ୍ଟ ହୁଏ ନାହିଁ।',
      step4Num: '୦୪',
      step4Title: 'ଅରୋମା-ଲକ୍ ସୁରକ୍ଷା ପ୍ୟାକେଜିଂ',
      step4Desc: 'ବାୟୁ, ଆର୍ଦ୍ରତା ଓ ଖରାରୁ ସୁରକ୍ଷା ଦେବା ପାଇଁ ଆଧୁନିକ ମଲ୍ଟି-ଲେୟାର ପ୍ୟାକ୍।',
      faqTag: 'ସ୍ୱଚ୍ଛତା ଓ ବିଶ୍ୱାସ',
      faqHeading: 'ବାରମ୍ବାର ପଚରାଯାଉଥିବା ପ୍ରଶ୍ନ',
      faqs: [
        {
          q: 'କନ୍ଧମାଳ ହଳଦୀ ସାରା ବିଶ୍ୱରେ କାହିଁକି ପ୍ରସିଦ୍ଧ?',
          a: 'କନ୍ଧମାଳ ହଳଦୀ ଭାରତ ସରକାରଙ୍କ ଦ୍ୱାରା ଜିଆଇ ଟ୍ୟାଗ୍ (#୬୧୦) ମାନ୍ୟତାପ୍ରାପ୍ତ। ଏଥିରେ ସର୍ବାଧିକ ୫.୨%+ କରକ୍ୟୁମିନ ଥାଏ।'
        },
        {
          q: 'ଏଥିରେ କୌଣସି କୃତ୍ରିମ ରଙ୍ଗ ବା ମିଶ୍ରଣ ଥାଏ କି?',
          a: 'ଆଦୌ ନୁହେଁ। ଶ୍ରୀକ୍ଷେତ୍ର ଗୋଲ୍ଡର ପ୍ରତ୍ୟେକ ଗ୍ରାମ୍ ୧୦୦% ଖାଣ୍ଟି। କୌଣସି ରାସାୟନିକ ରଙ୍ଗ ମିଶାଯାଏ ନାହିଁ।'
        },
        {
          q: 'ଅର୍ଡର କେତେ ଦିନରେ ପହଞ୍ଚିବ?',
          a: 'ଆମେ ୨୪ ଘଣ୍ଟା ମଧ୍ୟରେ କନ୍ଧମାଳରୁ ପଠାଉ। ମୁଖ୍ୟ ସହରଗୁଡ଼ିକରେ ୨ ରୁ ୪ ଦିନରେ ଡେଲିଭରି ମିଳିଥାଏ।'
        },
        {
          q: 'ଆମେ ବଡ଼ ଅର୍ଡର କିମ୍ବା ହୋଟେଲ ପାଇଁ ନେଇପାରିବା କି?',
          a: 'ହଁ, ଆମେ ଲ୍ୟାବ୍ ଟେଷ୍ଟ ସାର୍ଟିଫିକେଟ୍ ସହ ୫ ରୁ ୨୫ କିଗ୍ରା ହୋଲସେଲ୍ ପ୍ୟାକ୍ ଯୋଗାଇଥାଉ।'
        }
      ],
      closingQuote: 'ହର ଚୁଟକି ମେଁ ସ୍ୱର୍ଣ୍ଣିମ ମହକ — ପ୍ରତ୍ୟେକ ଭାରତୀୟ ରସୋଇ ପାଇଁ ପବିତ୍ର ଶୁଦ୍ଧତା।'
    },
    products: {
      badge: 'ରାଜକୀୟ କନ୍ଧମାଳ ସଂଗ୍ରହ',
      title: 'ରପ୍ତାନି ମାନର ଖାଣ୍ଟି ମସଲା',
      subtitle: '୩୮°C ରୁ କମ୍ ତାପମାତ୍ରାରେ ଶିଳରେ କୁଟା, ପ୍ରାକୃତିକ ସୁଗନ୍ଧ ଓ ଗାଢ଼ ରଙ୍ଗ।',
      giCertified: 'GI ଟ୍ୟାଗ୍ #୬୧୦',
      curcuminStandard: '୫.୨% – ୫.୮% କରକ୍ୟୁମିନ୍',
      zeroChemicals: 'ଶତପ୍ରତିଶତ ଭେଜାଲମୁକ୍ତ',
      stoneMilling: 'ଶିଳ କୁଟା',
      orderWhatsApp: 'ଅର୍ଡର କରନ୍ତୁ',
      viewSpecs: 'ଲ୍ୟାବ୍ ରିପୋର୍ଟ'
    },
    contact: {
      badge: 'ସିଧାସଳଖ ଯୋଗାଯୋଗ କେନ୍ଦ୍ର',
      title: 'ଶ୍ରୀକ୍ଷେତ୍ର ଗୋଲ୍ଡ ସହିତ',
      titleHighlight: 'ଯୋଗାଯୋଗ କରନ୍ତୁ',
      subtitle: 'ଖାଣ୍ଟି ମସଲା, ଘରୋଇ ଡେଲିଭରି କିମ୍ବା ରପ୍ତାନି ବିଷୟରେ ଜାଣିବା ପାଇଁ ଆମ ସହ ସିଧାସଳଖ ଯୋଗାଯୋଗ କରନ୍ତୁ।',
      instantTitle: 'ତ୍ୱରିତ ଯୋଗାଯୋଗ କେନ୍ଦ୍ର',
      liveDispatch: 'ଲାଇଭ୍ ଡେସ୍କ',
      formTitle: 'ସିଧାସଳଖ ବାର୍ତ୍ତା ପଠାନ୍ତୁ',
      formSubtitle: 'ଆପଣଙ୍କର ଆବଶ୍ୟକତା ଲେଖନ୍ତୁ ଏବଂ ତୁରନ୍ତ ହ୍ୱାଟ୍ସଆପ୍ ମେସେଜ୍ ପ୍ରସ୍ତୁତ କରନ୍ତୁ।',
      nameLabel: 'ପୂରା ନାମ *',
      phoneLabel: 'ଫୋନ୍ / ହ୍ୱାଟ୍ସଆପ୍ *',
      cityLabel: 'ସହର *',
      typeLabel: 'ଅର୍ଡରର ପ୍ରକାର',
      typeRetail: 'ଘରୋଇ ବ୍ୟବହାର (୧-୫ କିଗ୍ରା)',
      typeWholesale: 'ବ୍ୟବସାୟିକ ଯୋଗାଣ',
      typeDistributor: 'ଡିଷ୍ଟ୍ରିବ୍ୟୁଟର୍ ଏବଂ ଖୁଚୁରା',
      typeCatering: 'ହୋଟେଲ ଓ କ୍ୟାଟରିଂ',
      messageLabel: 'ମସଲାର ତାଲିକା',
      submitBtn: 'ହ୍ୱାଟ୍ସଆପ୍‌ରେ ପଠାନ୍ତୁ',
      submittedMsg: 'ବାର୍ତ୍ତା ପ୍ରସ୍ତୁତ! ହ୍ୱାଟ୍ସଆପ୍ ଖୋଲୁଅଛି।'
    },
    socialBot: {
      badge: 'ସାମାଜିକ ଗଣମାଧ୍ୟମ',
      sub: 'ଚାଷ ଭିଡିଓ, ପାରମ୍ପରିକ ରେସିପି ଓ ନୂଆ ଅପଡେଟ୍ ପାଇଁ ସବସ୍କ୍ରାଇବ କରନ୍ତୁ',
      waLabel: 'ହ୍ୱାଟ୍ସଆପ୍ ଚାଟ୍',
      waSub: '+91 93486 78951 • ତୁରନ୍ତ ଉତ୍ତର',
      ytLabel: 'ୟୁଟ୍ୟୁବ୍ ଚ୍ୟାନେଲ୍',
      ytSub: '@LuckySinghjourney • ଆମ ଯାତ୍ରା ଦେଖନ୍ତୁ',
      igLabel: 'ଇନଷ୍ଟାଗ୍ରାମ୍ ପୃଷ୍ଠା',
      igSub: '@shrikhetragoldmasala51 • ନିୟମିତ ଅପଡେଟ୍'
    }
  },

  kn: {
    langName: 'ಕನ್ನಡ',
    nav: {
      home: 'ಮುಖಪುಟ',
      about: 'ಪರಂಪರೆ',
      products: 'ಉತ್ಪನ್ನಗಳು',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      orderWhatsApp: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ',
      tagline: 'ಅಪ್ಪಟ ಮಸಾಲೆಗಳು'
    },
    home: {
      badge: 'ಭೌಗೋಳಿಕ ಸೂಚ್ಯಂಕ (GI) ಮಾನ್ಯತೆ • ಕಂಧಮಾಲ್, ಒಡಿಶಾ',
      slogans: [
        { line1: 'ಪ್ರತಿ ಚಿಟಿಕೆಯಲ್ಲೂ', line2: 'ಸುವರ್ಣ ಸುವಾಸನೆ' },
        { line1: 'ಪವಿತ್ರ ಮಣ್ಣು.', line2: 'ಅಖಂಡ ಶುದ್ಧತೆ.' },
        { line1: 'ಸಾಂಪ್ರದಾಯಿಕ ಕಲ್ಲುಕುಟು.', line2: 'ರಾಜವಂಶದ ಸುವಾಸನೆ.' }
      ],
      description: 'ಪೂರ್ವ ಘಟ್ಟಗಳ ಪವಿತ್ರ ಮತ್ತು ಖನಿಜ-ಸಮೃದ್ಧ ಮಣ್ಣಿನಿಂದ ನೇರವಾಗಿ ನಿಮ್ಮ ಮನೆಗೆ. ನೈಸರ್ಗಿಕ ಸುಗಂಧ ಮತ್ತು ಕರ್ಕ್ಯುಮಿನ್ ರಕ್ಷಿಸಲು ಸಾಂಪ್ರದಾಯಿಕ ಕಲ್ಲುಕೂಟು ವಿಧಾನದಿಂದ ಸಿದ್ಧಪಡಿಸಿದ ಅಪ್ಪಟ ಮಸಾಲೆ.',
      exploreBtn: 'ಮಸಾಲೆಗಳನ್ನು ನೋಡಿ',
      whatsappBtn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ',
      metrics: {
        curcuminVal: '5.2%+',
        curcuminLabel: 'ನೈಸರ್ಗಿಕ ಕರ್ಕ್ಯುಮಿನ್',
        giVal: 'GI #610',
        giLabel: 'ಒಡಿಶಾ ಪ್ರಮಾಣೀಕೃತ',
        heatVal: '<35°C',
        heatLabel: 'ಶೀತಲ ಕಲ್ಲುಕೂಟು'
      },
      showcase: {
        floatingTag1: 'ಕಂಧಮಾಲ್ GI ಮಾನ್ಯತೆ',
        floatingTag2: 'ಕಲ್ಲುಕೂಟು ಪುಡಿ <35°C',
        provenance: 'ಏಕ-ತೋಟದ ನೈಸರ್ಗಿಕ ಮೂಲ',
        tribalTag: 'ಬುಡಕಟ್ಟು ಪರಂಪರೆಯ ಕೊಯ್ಲು',
        curcuminLabel: 'ಕರ್ಕ್ಯುಮಿನಾಯ್ಡ್ಸ್',
        oilLabel: 'ನೈಸರ್ಗಿಕ ತೈಲ',
        purityLabel: 'ಶುದ್ಧತೆಯ ಸೂಚ್ಯಂಕ',
        items: [
          {
            id: 'haldi',
            title: 'ಕಂಧಮಾಲ್ ಅರಿಶಿನ',
            badge: 'GI ಟ್ಯಾಗ್ #610',
            curcumin: '5.2%+',
            aromaScore: '98/100',
            volatileOil: '3.4%',
            harvest: 'ಪರ್ವತ ಬುಡಕಟ್ಟು',
            color: '#F59E0B',
            img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80',
            desc: '900 ಮೀಟರ್ ಎತ್ತರದ ಗಿರಿಶ್ರೇಣಿಯ ನೈಸರ್ಗಿಕ ಅರಿಶಿನ. 35°C ಗಿಂತ ಕಡಿಮೆ ತಾಪಮಾನದಲ್ಲಿ ಕಲ್ಲುಕೂಟು ವಿಧಾನದಿಂದ ಪುಡಿಮಾಡಲಾಗಿದೆ.'
          },
          {
            id: 'garam-masala',
            title: 'ರಾಯಲ್ ಗರಂ ಮಸಾಲ',
            badge: '16 ಇಡೀ ಮಸಾಲೆಗಳು',
            curcumin: 'ದೇವಸ್ಥಾನದ ಪಾಕವಿಧಾನ',
            aromaScore: '96/100',
            volatileOil: '4.1%',
            harvest: 'ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿದ',
            color: '#D97706',
            img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
            desc: 'ಹಸಿರು ಏಲಕ್ಕಿ, ಜಾವಿತ್ರಿ, ಲವಂಗ, ಚಕ್ಕೆ ಮತ್ತು ಅನಾನಸ್ ಹೂವಿನ ಸಾಂಪ್ರದಾಯಿಕ ವೈದಿಕ ಮಿಶ್ರಣ.'
          },
          {
            id: 'chilli',
            title: 'ಕಂಧಮಾಲ್ ಒಣಮೆಣಸಿನಕಾಯಿ',
            badge: 'ಕೃತಕ ಬಣ್ಣ ರಹಿತ',
            curcumin: 'ನೈಸರ್ಗಿಕ ಖಾರ',
            aromaScore: '92/100',
            volatileOil: '2.8%',
            harvest: 'ನೈಸರ್ಗಿಕ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿದ',
            color: '#DC2626',
            img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
            desc: 'ಬೆಟ್ಟಗಳಲ್ಲಿ ಬಿದಿರಿನ ಚಾಪೆಗಳ ಮೇಲೆ ಒಣಗಿಸಿದ ಶುದ್ಧ ಕೆಂಪು ಮೆಣಸಿನಕಾಯಿ. ಯಾವುದೇ ಕೃತಕ ಬಣ್ಣವಿಲ್ಲ.'
          }
        ]
      },
      credentials: {
        tag: 'ಸಾರ್ವಭೌಮ ಗುಣಮಟ್ಟ',
        title: 'ವಿಶ್ವದಲ್ಲೇ ಭಾರತವನ್ನು ಪ್ರತಿನಿಧಿಸುವ ಅಪ್ಪಟ ಶುದ್ಧತೆ',
        cards: [
          {
            title: 'GI-ಮಾನ್ಯತೆ ಪಡೆದ ಕಂಧಮಾಲ್ ಮಣ್ಣು',
            desc: 'ಭೌಗೋಳಿಕ ಸೂಚ್ಯಂಕ ನೋಂದಣಿ ಸಂಖ್ಯೆ 610 ರ ಅಡಿಯಲ್ಲಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ. 5.2% ಕ್ಕಿಂತ ಹೆಚ್ಚು ನೈಸರ್ಗಿಕ ಕರ್ಕ್ಯುಮಿನ್ ಹೊಂದಿರುವ ರಸಾಯನಿಕ-ಮುಕ್ತ ಮಣ್ಣು.'
          },
          {
            title: 'ಶೀತಲ ಕಲ್ಲುಕೂಟು ಪುಡಿ',
            desc: 'ವಾಣಿಜ್ಯ ಯಂತ್ರಗಳು 80°C ಗಿಂತ ಹೆಚ್ಚು ಬಿಸಿಯಾಗಿ ಸುವಾಸನೆಯ ತೈಲವನ್ನು ನಾಶಮಾಡುತ್ತವೆ. ನಮ್ಮ ಕಲ್ಲುಕೂಟು 35°C ಗಿಂತ ಕಡಿಮೆ ಇರುತ್ತದೆ.'
          },
          {
            title: 'ಶೂನ್ಯ ಕಲಬೆರಕೆ',
            desc: 'ರಫ್ತು ದರ್ಜೆಯ ಶುದ್ಧತೆ: ಸೀಸದ ಕ್ರೋಮೇಟ್, ಸೀಮೆಸುಣ್ಣ, ಅಥವಾ ಕೃತಕ ಸೂಡಾನ್ ಬಣ್ಣದಿಂದ ಸಂಪೂರ್ಣ ಮುಕ್ತ. 100% ನೈಸರ್ಗಿಕ.'
          }
        ]
      },
      productsSection: {
        tag: 'ಕಲ್ಲುಕೂಟು ಮಸಾಲೆ ಸಂಗ್ರಹ',
        title: 'ನಮ್ಮ ವಿಶೇಷ ಮಸಾಲೆಗಳು',
        orderBtn: 'ಆರ್ಡರ್ ಮಾಡಿ',
        items: [
          {
            name: 'ಕಂಧಮಾಲ್ ಅರಿಶಿನ ಪುಡಿ',
            tagline: 'GI-ಟ್ಯಾಗ್ • 5.2% ನೈಸರ್ಗಿಕ ಕರ್ಕ್ಯುಮಿನ್',
            desc: 'ಪೂರ್ವ ಘಟ್ಟಗಳ ಸಾವಯವ ಬುಡಕಟ್ಟು ಮಣ್ಣಿನಿಂದ ಕಟಾವು ಮಾಡಲಾಗಿದೆ. ಅತ್ಯುತ್ತಮ ಸುವಾಸನೆ ಮತ್ತು ಆರೋಗ್ಯಕರ ಗುಣಗಳಿಗಾಗಿ ನಿಧಾನವಾಗಿ ಪುಡಿಮಾಡಲಾಗಿದೆ.',
            badge: 'GI ಟ್ಯಾಗ್ #610',
            price: '₹140',
            weight: '200g',
            img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'ರಾಯಲ್ ಶ್ರೀಕ್ಷೇತ್ರ ಗರಂ ಮಸಾಲ',
            tagline: '16 ಪವಿತ್ರ ಇಡೀ ಮಸಾಲೆಗಳು',
            desc: 'ಪುರಿ ದೇವಾಲಯದ ಪ್ರಾಚೀನ ಪಾಕಪದ್ಧತಿ. ಏಲಕ್ಕಿ, ಲವಂಗ ಮತ್ತು ದಾಲ್ಚಿನ್ನಿಯ ನೈಸರ್ಗಿಕ ಸುವಾಸನೆ ಸಂರಕ್ಷಿಸಲಾಗಿದೆ.',
            badge: 'ವಿಶೇಷ ಮಿಶ್ರಣ',
            price: '₹180',
            weight: '150g',
            img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿದ ಕಂಧಮಾಲ್ ಮೆಣಸು',
            tagline: 'ನೈಸರ್ಗಿಕ ಗಾಢ ಕೆಂಪು • ಮಧ್ಯಮ ಖಾರ',
            desc: 'ಬೆಟ್ಟಗಳಲ್ಲಿ ಬಿದಿರಿನ ಚಾಪೆಗಳ ಮೇಲೆ ಒಣಗಿಸಲಾಗಿದೆ. ಯಾವುದೇ ಕೃತಕ ತೈಲ ಅಥವಾ ಬಣ್ಣವಿಲ್ಲದೆ ಅಪ್ಪಟ ರುಚಿ.',
            badge: 'ಶೂನ್ಯ ಕಲಬೆರಕೆ',
            price: '₹130',
            weight: '200g',
            img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'ಘಮಘಮಿಸುವ ಸಾಂಪ್ರದಾಯಿಕ ಕೊತ್ತಂಬರಿ ಪುಡಿ',
            tagline: 'ಸಣ್ಣ ಬೀಜ • ಅಧಿಕ ನೈಸರ್ಗಿಕ ತೈಲ',
            desc: 'ತಾಜಾ ನೈಸರ್ಗಿಕ ಸುವಾಸನೆ ಹೊಂದಿರುವ ಸಣ್ಣ ಬೀಜಗಳು. ಸಾಂಬಾರ್ ಮತ್ತು ಪಲ್ಯಗಳಿಗೆ ಆಕರ್ಷಕ ರುಚಿ ನೀಡುತ್ತದೆ.',
            badge: 'ಸಾಂಪ್ರದಾಯಿಕ ಬೆಳೆ',
            price: '₹110',
            weight: '200g',
            img: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=700&q=80'
          }
        ]
      },
      exportBanner: {
        tag: 'ದೇಶೀಯ ವಿತರಣೆ ಮತ್ತು ಅಂತಾರಾಷ್ಟ್ರೀಯ ರಫ್ತು ವಿಚಾರಣೆ',
        title: 'ಪವಿತ್ರ ಒಡಿಶಾದ ಸುವಾಸನೆಯನ್ನು ನಿಮ್ಮ ಅಡುಗೆಮನೆಗೆ ತನ್ನಿ',
        desc: 'ಚಿಲ್ಲರೆ ಪ್ಯಾಕ್‌ಗಳು, ಕೌಟುಂಬಿಕ ಉಡುಗೊರೆಗಳು ಅಥವಾ ಅಂತಾರಾಷ್ಟ್ರೀಯ ಸಗಟು ರಫ್ತಿಗೆ ನೇರವಾಗಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ.',
        whatsappBtn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನೇರ ಆರ್ಡರ್',
        aboutBtn: 'ನಮ್ಮ ಪರಂಪರೆಯ ಕಥೆ ಓದಿ'
      }
    },
    about: {
      badge: 'ಪವಿತ್ರ ಮಣ್ಣು ಮತ್ತು ಬುಡಕಟ್ಟು ಪರಂಪರೆ',
      title: 'ಕಂಧಮಾಲ್ ಮಸಾಲೆಗಳ',
      titleHighlight: 'ರಾಜಮನೆತನದ ಇತಿಹಾಸ',
      subtitle: 'ಪೂರ್ವ ಘಟ್ಟಗಳ 900 ಮೀಟರ್ ಎತ್ತರದ ಬೆಟ್ಟಗಳು, ವೈದಿಕ ಶೀತಲ-ಕುಟ್ಟುವ ಪರಂಪರೆ ಮತ್ತು 1,200+ ಬುಡಕಟ್ಟು ರೈತರ ಸಮರ್ಪಣೆ.',
      expeditionTitle: 'ಶುದ್ಧತೆಯ ಮೂರು ಪವಿತ್ರ ಸ್ತಂಭಗಳು',
      expeditionSubtitle: 'ಹೊಲದಿಂದ ನಿಮ್ಮ ಅಡುಗೆಮನೆಗೆ ಅಪ್ಪಟ ಮಸಾಲೆ ಹೇಗೆ ತಲುಪುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಿ.',
      pillar1Tag: 'ಎತ್ತರ: 900 ಮೀಟರ್',
      pillar1Title: 'ಪರ್ವತದ ಪವಿತ್ರ ಕೆಂಪು ಮಣ್ಣು',
      pillar1Desc: 'ಕಂಧಮಾಲ್‌ನ ನೈಸರ್ಗಿಕ ಮಳೆ ನೀರು ಮತ್ತು ಖನಿಜಯುಕ್ತ ಮಣ್ಣು ಅರಿಶಿನಕ್ಕೆ 5.2%+ ಕರ್ಕ್ಯುಮಿನ್ ಮತ್ತು ಬಂಗಾರದ ಬಣ್ಣವನ್ನು ನೀಡುತ್ತದೆ.',
      pillar2Tag: '1,200+ ಬುಡಕಟ್ಟು ರೈತರು',
      pillar2Title: 'ಬುಡಕಟ್ಟು ರಕ್ಷಕರು ಮತ್ತು ನೇರ ವ್ಯಾಪಾರ',
      pillar2Desc: 'ಬುಡಕಟ್ಟು ರೈತರಿಂದ ನೇರ ಖರೀದಿ. ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ಸಾಂಪ್ರದಾಯಿಕ ಸಾವಯವ ಕೃಷಿಗೆ ಪ್ರೋತ್ಸಾಹ.',
      pillar3Tag: 'ಶೀತಲ ಕುಟ್ಟುವಿಕೆ (<35°C)',
      pillar3Title: 'ಪ್ರಾಚೀನ ಕಲ್ಲುಕುಟು ವಿಧಾನ',
      pillar3Desc: 'ವೇಗದ ಗಿರಣಿಗಳು ಎಣ್ಣೆಯನ್ನು ಸುಡುತ್ತವೆ. ನಮ್ಮ ಕಲ್ಲುಕುಟು 35°C ಗಿಂತ ಕಡಿಮೆ ಇದ್ದು ಎಲ್ಲಾ ನೈಸರ್ಗಿಕ ಸುವಾಸನೆಯನ್ನು ಕಾಪಾಡುತ್ತದೆ.',
      processTag: 'ಪವಿತ್ರ ಪ್ರಯಾಣ',
      processHeading: 'ಮಣ್ಣಿನಿಂದ ಸುವಾಸನೆಯವರೆಗೆ 4 ಹಂತಗಳು',
      processSub: 'ಯಾವುದೇ ಕಲಬೆರಕೆಯಿಲ್ಲ, 100% ಅಪ್ಪಟ ಮತ್ತು ನೈಸರ್ಗಿಕ.',
      step1Num: '01',
      step1Title: 'ಸಾವಯವ ಚಳಿಗಾಲದ ಕೊಯ್ಲು',
      step1Desc: 'ಚಳಿಗಾಲದ ಮಂಜಿನ ಮುಂಜಾನೆ ಬುಡಕಟ್ಟು ರೈತರಿಂದ ಕೈಯಿಂದ ಆರಿಸಿದ ಅರಿಶಿನದ ಬೇರುಗಳು.',
      step2Num: '02',
      step2Title: 'ಬಿದಿರಿನ ಚಾಪೆಯ ಮೇಲೆ ಒಣಗಿಸುವುದು',
      step2Desc: 'ಯಾವುದೇ ರಸಾಯನಿಕಗಳಿಲ್ಲದೆ 14-21 ದಿನಗಳವರೆಗೆ ನೈಸರ್ಗಿಕ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸುವುದು.',
      step3Num: '03',
      step3Title: 'ನಿಧಾನ ಕಲ್ಲುಕೂಟು',
      step3Desc: '35°C ಗಿಂತ ಕಡಿಮೆ ತಾಪಮಾನದಲ್ಲಿ ಕಲ್ಲಿನಿಂದ ಪುಡಿ ಮಾಡಲಾಗುತ್ತದೆ.',
      step4Num: '04',
      step4Title: 'ಅರೋಮಾ-ಲಾಕ್ ಸುರಕ್ಷಿತ ಪ್ಯಾಕಿಂಗ್',
      step4Desc: 'ತಾಜಾತನವನ್ನು ರಕ್ಷಿಸಲು ಬಹುಪದರದ ಆಧುನಿಕ ಏರ್-ಟೈಟ್ ಪ್ಯಾಕೇಜಿಂಗ್.',
      faqTag: 'ಪಾರದರ್ಶಕತೆ ಮತ್ತು ನಂಬಿಕೆ',
      faqHeading: 'ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
      faqs: [
        {
          q: 'ಕಂಧಮಾಲ್ ಅರಿಶಿನ ಏಕೆ ಪ್ರಸಿದ್ಧವಾಗಿದೆ?',
          a: 'ಕಂಧಮಾಲ್ ಅರಿಶಿನಕ್ಕೆ ಅಧಿಕೃತ ಜಿಐ ಟ್ಯಾಗ್ (#610) ಇದೆ. ಇದರಲ್ಲಿ 5.2%+ ನೈಸರ್ಗಿಕ ಕರ್ಕ್ಯುಮಿನ್ ಇರುತ್ತದೆ.'
        },
        {
          q: 'ಇದರಲ್ಲಿ ಯಾವುದೇ ಕೃತಕ ಬಣ್ಣ ಸೇರಿಸಲಾಗಿದೆಯೇ?',
          a: 'ಖಂಡಿತ ಇಲ್ಲ. ಶ್ರೀಕ್ಷೇತ್ರ ಗೋಲ್ಡ್‌ನ ಪ್ರತಿಯೊಂದು ಗ್ರಾಮ 100% ಶುದ್ಧವಾಗಿರುತ್ತದೆ.'
        },
        {
          q: 'ಡೆಲಿವರಿ ಎಷ್ಟು ದಿನಗಳಲ್ಲಿ ಆಗುತ್ತದೆ?',
          a: 'ನಾವು 24 ಗಂಟೆಗಳಲ್ಲಿ ರವಾನಿಸುತ್ತೇವೆ. ಪ್ರಮುಖ ನಗರಗಳಿಗೆ 2 ರಿಂದ 4 ದಿನಗಳಲ್ಲಿ ತಲುಪುತ್ತದೆ.'
        },
        {
          q: 'ಹೋಟೆಲ್ ಅಥವಾ ಸಗಟು ಆರ್ಡರ್ ಲಭ್ಯವಿದೆಯೇ?',
          a: 'ಹೌದು, ಲ್ಯಾಬ್ ಪರೀಕ್ಷಾ ವರದಿಯೊಂದಿಗೆ 5 ಕೆಜಿಯಿಂದ 25 ಕೆಜಿ ಸಗಟು ಪ್ಯಾಕ್‌ಗಳು ಲಭ್ಯವಿವೆ.'
        }
      ],
      closingQuote: 'ಪ್ರತಿ ಚಿಟಿಕೆಯಲ್ಲೂ ಸುವರ್ಣ ಸುವಾಸನೆ — ಪ್ರತಿಯೊಂದು ಭಾರತೀಯ ಅಡುಗೆಮನೆಗೆ ಪವಿತ್ರ ಶುದ್ಧತೆ.'
    },
    products: {
      badge: 'ರಾಜಮನೆತನದ ಕಂಧಮಾಲ್ ಸಂಗ್ರಹ',
      title: 'ರಫ್ತು ಗುಣಮಟ್ಟದ ಅಪ್ಪಟ ಮಸಾಲೆಗಳು',
      subtitle: '38°C ಗಿಂತ ಕಡಿಮೆ ತಾಪಮಾನದಲ್ಲಿ ಶೀತಲ ಕಲ್ಲುಕೂಟು ವಿಧಾನದಿಂದ ತಯಾರಿಸಿದ ಅಪ್ಪಟ ಮಸಾಲೆ.',
      giCertified: 'GI ಟ್ಯಾಗ್ #610',
      curcuminStandard: '5.2% – 5.8% ಕರ್ಕ್ಯುಮಿನ್',
      zeroChemicals: 'ಶೂನ್ಯ ಕಲಬೆರಕೆ',
      stoneMilling: 'ಕಲ್ಲುಕೂಟು ಪುಡಿ',
      orderWhatsApp: 'ಆರ್ಡರ್ ಮಾಡಿ',
      viewSpecs: 'ಲ್ಯಾಬ್ ವರದಿ'
    },
    contact: {
      badge: 'ನೇರ ಸಂಪರ್ಕ ಕೇಂದ್ರ',
      title: 'ಶ್ರೀಕ್ಷೇತ್ರ ಗೋಲ್ಡ್',
      titleHighlight: 'ಸಂಪರ್ಕಿಸಿ',
      subtitle: 'ಅಪ್ಪಟ ಮಸಾಲೆಗಳು, ಮನೆ ವಿತರಣೆ ಅಥವಾ ರಫ್ತು ವಿಚಾರವಾಗಿ ನಮ್ಮ ತಂಡವನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
      instantTitle: 'ತ್ವರಿತ ಸಂಪರ್ಕ ಕೇಂದ್ರ',
      liveDispatch: 'ಲೈವ್ ಡೆಸ್ಕ್',
      formTitle: 'ನೇರ ಸಂದೇಶ ಕಳುಹಿಸಿ',
      formSubtitle: 'ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಭರ್ತಿ ಮಾಡಿ ಮತ್ತು ತಕ್ಷಣ ವಾಟ್ಸಾಪ್ ಸಂದೇಶವನ್ನು ಸಿದ್ಧಪಡಿಸಿ.',
      nameLabel: 'ಪೂರ್ಣ ಹೆಸರು *',
      phoneLabel: 'ಫೋನ್ / ವಾಟ್ಸಾಪ್ *',
      cityLabel: 'ನಗರ *',
      typeLabel: 'ವಿಚಾರಣೆಯ ಪ್ರಕಾರ',
      typeRetail: 'ಮನೆಯ ಬಳಕೆ (1-5 ಕೆಜಿ)',
      typeWholesale: 'ಸಗಟು ಪೂರೈಕೆ',
      typeDistributor: 'ವಿತರಕರು ಮತ್ತು ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿಗಳು',
      typeCatering: 'ಹೋಟೆಲ್ ಮತ್ತು ಅಡುಗೆ ಸೇವೆ',
      messageLabel: 'ಮಸಾಲೆಗಳ ವಿವರ',
      submitBtn: 'ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಕಳುಹಿಸಿ',
      submittedMsg: 'ವಿವರಗಳು ಸಿದ್ಧವಾಗಿವೆ! ವಾಟ್ಸಾಪ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ.'
    },
    socialBot: {
      badge: 'ಫಾಲೋ ಮಾಡಿ ಮತ್ತು ಸಂಪರ್ಕಿಸಿ',
      sub: 'ಕೃಷಿ ವಿಡಿಯೋಗಳು, ಪಾಕವಿಧಾನ ಮತ್ತು ಅಪ್ಡೇಟ್‌ಗಳಿಗಾಗಿ ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡಿ',
      waLabel: 'ವಾಟ್ಸಾಪ್ ಚಾಟ್',
      waSub: '+91 93486 78951 • ತ್ವರಿತ ಪ್ರತಿಕ್ರಿಯೆ',
      ytLabel: 'ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್',
      ytSub: '@LuckySinghjourney • ನಮ್ಮ ಜರ್ನಿ ನೋಡಿ',
      igLabel: 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್',
      igSub: '@shrikhetragoldmasala51 • ದೈನಂದಿನ ಅಪ್ಡೇಟ್'
    }
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('sgm_language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('sgm_language', language);
  }, [language]);

  const t = translations[language] || translations.en;

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      currentLang: language, 
      changeLanguage: setLanguage, 
      t, 
      translations 
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: 'en',
      setLanguage: () => {},
      currentLang: 'en',
      changeLanguage: () => {},
      t: translations.en,
      translations
    };
  }
  return context;
}

export default LanguageContext;
