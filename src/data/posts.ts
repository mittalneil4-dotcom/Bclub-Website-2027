export type BlogBlock =
  | { type: "paragraph"; html: string }
  | { type: "heading"; level: number; text: string }
  | { type: "blockquote"; html: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "image"; src: string; caption?: string }
  | { type: "table"; rows: string[][] }
  | { type: "divider" };

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  hero: string | null;
  excerpt: string;
  blocks: BlogBlock[];
}

export const posts: BlogPost[] = [
  {
    "slug": "brexit",
    "title": "BREXIT",
    "subtitle": "",
    "category": "Finance",
    "date": "June 22, 2016",
    "hero": "/blog-img/brexit.jpeg",
    "excerpt": "“…We are with Europe but not of it. If Britain must choose between Europe and the open sea, she must always choose the open sea…” \n                         -Winston Churchill",
    "blocks": [
      {
        "type": "paragraph",
        "html": "“…We are with Europe but not of it. If Britain must choose between Europe and the open sea, she must always choose the open sea…” \n                         -Winston Churchill"
      },
      {
        "type": "paragraph",
        "html": "On 23rd June, one of the biggest powerhouses in the world will be voting to determine whether they remain a part of a treaty they signed into, or will they finally part ways. The cry for Britain’s exit from the European Union has never been stronger, which means the vote this time is likely to announce the end of Britain’s presence in the European Union. Yes you guessed it right – Brexit is in fact the abbreviation for “British Exit”. The vote however is symbolic for far more than just the decision to stay or leave, it’s about power and freedom and David Cameron will definitely be holding his breath until the results are out. The referendum might just be limited to Britain but the tremors will clearly be felt throughout the world. Here’s your guide to how and to what extent the European Union and Britain will be affected."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How did the issue come up?"
      },
      {
        "type": "paragraph",
        "html": "The Brexit debate has been raging since January 2013, when David Cameron, the Prime Minster of the United Kingdom promised that, should the Conservatives win a parliamentary majority at the 2015 general election, the UK Government would negotiate more favourable arrangements for continuing British membership of the EU, before holding a referendum as to whether the UK should remain in or leave the EU.The move was designed to stop members of his Conservative party from defecting to the United Kingdom Independence Party (UKIP), which pushes for separation from the bloc. Mr. Cameron strongly believes in the benefits of continued EU membership, but a handful of high-profile MPs in his party, pledged support for the “out” campaigners."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "The European Union"
      },
      {
        "type": "paragraph",
        "html": "The formation of the European Union (EU) had its origins after 1945, in the desire to tie Europe's nations so closely togetherthat they would never again wreak havoc on each other, as had happened during World War II.However, Britain has had an uneasy relationship with the European Union. In 1950, only 10% of Britain’s exports went to the six countries that formed the then European Coal and Steel Community (ECSC). In 1955, the ECSC decided to form the European Economic Community (EEC), the precursor of today’s EU. Concerned about sovereignty, Britain refrained from joining the EEC and instead, cajoled six much smaller European countries into forming the European Free-Trade Association (EFTA). Eventually impressed by the EEC’s superior economic performance, Britain joined it in 1973 under Edward Heath. Since then, British trade with other EU countries has risen drastically and presently, the EU takes over 51% of British exports. This is a clear indicator of Britain’s dependence on the EU for trade; and regardless of Brexiters’ whining and the result of the referendum, it establishes the EU as a key partner."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "What do Brexiters have to Say?"
      },
      {
        "type": "image",
        "src": "/blog-img/bexiters_say.jpg"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "The Element of Delusion in Brexit"
      },
      {
        "type": "paragraph",
        "html": "The opinions that most Brexiters communicate to the public are strategies to garner votes, and are far from being pragmatic. Here are a few reality checks:"
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Sovereignty is an illusion in a globalized world. Britain gives up sovereignty in exchange for clout through its memberships of NATO, the IMF and countless other power-sharing, rule-setting institutions.",
          "Despite being in the EU, Britain’s product and labor markets are among the developed world’s least regulated. This rubbishes the claim that the EU constantly regulates British affairs.",
          "Although Britain contributes to the EU budget by paying approximately 340 Euros per household, it is estimated that the gain is 3000 Euros for the same.",
          "If Norway and Switzerland (whose arrangements with the EU many Brexiters idolize) is a guide, the Union would also demand the free movement of people and a big payment to its budget.The access to the single large market will come at a cost which, the two parties will perhaps not be able to negotiate to the point of mutual benefit.",
          "Under the current circumstances, the UK is heavily dependent on the EU; the latter takes almost half of Britain’s exports, whereas Britain takes less than 10% of the EU’s. The British trade deficit is mostly with the Germans and the Spanish, not with the other 25 countries that would have to agree on a new trade deal. Moreover, the EU has 53 free-trade deals with various countries including the US, China and India, from which a post-Brexit Britain would be excluded. Britain would have to try to replicate them, a huge challenge, given the amount of time required to secure a trade deal.",
          "To some Euro sceptics, these hardships would be worth it in exchange for reclaimed sovereignty. After the European Communities Act 1972, EU laws were given priority over UK laws. Britain will regain its lost power. However, the gain would be partly illusory. Once outside the EU, Britain would still be conducting business with the EU where it would encounter more red tapism than it presently does."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "What Impact on the UK will Brexit have?"
      },
      {
        "type": "paragraph",
        "html": "Saying yes to Brexit will not mean that the country can exit the Union overnight. The separation will be a long, complicated and arduous process and might even take up to 2 years. Will Britain really benefit by leaving? Read on to find out."
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "A decision to leave will be seen by many as a hostile and destabilizing act for a union that is already on its knees. The EU will be desperate to show that a decision to leave does not have a painless outcome and Britain might have to encounter unfriendly markets for a while.",
          "A Britain outside the Union would lose its vote and influence over the terms of its participation in the single market. Meanwhile, rival financial centers such as Paris and Frankfurt would seize the opportunity to establish rules that would help them win back business from London.",
          "It would imperil Britain’s security, when threats from terrorists and foreign powers are at their most severe in years, and the entirety of Europe is faced with one of the largest refugee crises. And far from reclaiming sovereignty, Britons would be forgoing clout, by giving up membership of a powerful club whose actions they can influence better from within than without.The European arrest warrant is a case in point. Set up in 2004, this EU-wide system to fast-track the extradition of dangerous criminals was used by Britain to seize a suspect in a failed follow-up to the 2005 London transport bombings who fled to Italy, and to haul a fugitive murderer back from Poland in 2012.",
          "Many believe that Brexit would lead to another referendum on independence by the Scottish, even though the first one maintained status quo. The Scottish National Party is campaigning to stay in and is known to be more pro-European.",
          "Brexit may trigger disputes between Britain and Ireland since their economic, trade and political relations depend heavily on both belonging to the EU. This helped underpin the peace process in Northern Ireland."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Economic Aspect:"
      },
      {
        "type": "image",
        "src": "/blog-img/ecoaspect.png"
      },
      {
        "type": "image",
        "src": "/blog-img/ecoaspect1.png"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "CONSEQUENCES OF BREXIT"
      },
      {
        "type": "table",
        "rows": [
          [
            "",
            "Impact on the United Kingdom",
            "Impact on the Europian Union"
          ],
          [
            "Trade within Europe",
            "Regulatory divergence grows over time, increasing the cost of trade, impacting on volumes and the UK place in supply chains.",
            "EU trade matters more for the UK than UK trade for the EU, but some states with big bilateral surpluses feel a macro chill from Brexit."
          ],
          [
            "Foreign Direct Investment",
            "The UK is less attractive as a gateway to Europe, as a base for corporate HQ's and as a location for investment from Europe.",
            "Businesses find it difficult to relocate investment from the UK and there is a risk the UK attempts to undercut the EU on standards to attract FDI"
          ],
          [
            "Liberalisation and Regulation",
            "The UK loses influence over EU regulation without gaining much freedom to regulate independently.",
            "The balance in the European Council shifts away from liberalization and it becomes harder to form a blocking minority against illiberal measures."
          ],
          [
            "Industrial Policy",
            "The UK gains flexibilty over industrial policy, but loses the benefits from scale and influence in some areas.",
            "There could be a weakening of competition policy, loser collaboration in education and research and impacts on public procurement."
          ],
          [
            "Immigration",
            "Immigration is tightened, damaging competitiveness, particularly of London, but how much depends on Brexit model.",
            "Some countries are affected by the impact on diverted migration, with the extent of political contagion a big unknown."
          ],
          [
            "Budget",
            "The UK gains financially, but how much depends on the model, and variation of the net impact across the UK regions complicates Brexit politics.",
            "The EU loses a budget disciplinarian and a majr net contributor, with the gap needing to be filled by higher contributions or less spending."
          ]
        ]
      },
      {
        "type": "paragraph",
        "html": "Moderate"
      },
      {
        "type": "paragraph",
        "html": "Significant"
      },
      {
        "type": "paragraph",
        "html": "Severe"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "The Big Picture"
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Victory for Britain’s secessionists in the referendum would hand leverage to countries at the heart of the European project, Germany and France, who would drive a hard bargain to deter others from following the British out the door.",
          "Brexit would deal a heavy blow to Europe, a continent already on the ropes. It would uncouple the world’s fifth-largest economy from its biggest market, and unmoor the fifth-largest defense spender from its allies.",
          "The UK consistently ranks highly in international surveys of soft power and this is a source of influence for the EU. If the UK leaves the EU, this will not only diminish the bloc’s soft power assets, but also damage perceptions –and hence the soft power -of the EU itself.",
          "America has been the system operator of international order built on a strong, stable Transatlantic Alliance supported by the twin pillars of NATO and the EU. If Britain leaves the EU, America’s closest ally would be marginalized. Europe would be poorer without Britain’s voice: more dominated by Germany; and, surely, less liberal, more protectionist and more inward-looking. The whole European project at risk of unraveling at precisely the time new economic and security threats confront the West.",
          "Faced with a rising China, a declining but risk-inclined Russia, and the turmoil in the Middle East, close transatlantic cooperation will be crucial to maintaining a liberal international order over the long term. Brexit, by weakening both Europe and Britain, would make a disorderly international system more likely.",
          "The EU has become an increasingly important part of the West’s foreign and security policy, whether it concerns a nuclear deal with Iran, the threat of terrorism or the imposition of sanctions against Russia. Without Britain, it would be harder for the EU to pull its global weight—a big loss to the West in a troubled neighborhood, from Russia through Syria to north Africa. It is little wonder that Russia’s Vladimir Putin is keen on Brexit—and that America’s Barack Obama is not. It would be shortsighted for Euro sceptics to be indifferent to this."
        ]
      },
      {
        "type": "paragraph",
        "html": "The information you have soaked in from the article must have given you a mixed feeling. On one hand Brexit will empower Britain and give it more freedom to operate through its own ways but on the other it will lose out on the political front; hard policies from EU against Britain may cripple its trade relations. For EU there seems to be a greater downside if Brexit does happen, as it will lose the power of influence that came with Britain along with most of its soft power. However, the EU could be able to maintain most of its trade success, but it will be a big loser on the world scale as its ability to pull off defense related deals and sanctions will be reduced substantially. The following is an illustration of the dynamics that the Brexit deals with:"
      },
      {
        "type": "image",
        "src": "/blog-img/eunion.png"
      },
      {
        "type": "paragraph",
        "html": "While there seems to be plenty of reasons for members of the EU to be worried there is the curious case of Germany that might not be too unhappy considering it would acquire centre stage at the EU and be able to pull a lot more weight. Also Russia would be keen to see the EU collapse post Brexit, while USA will be very unhappy with an exit as they would stand to lose their greatest ally in Europe. Overall, the referendum will be a highly watched one."
      }
    ]
  },
  {
    "slug": "deep_fake",
    "title": "DEEP FAKES",
    "subtitle": "",
    "category": "Technology",
    "date": "October 4, 2017",
    "hero": "/blog-img/df01.jpg",
    "excerpt": "Remember the Sunfeast ad? The one where your face could be mapped onto someone else’s and boom you get featured in an advertisement with Shah Rukh Khan. Cadbury had a similar marke",
    "blocks": [
      {
        "type": "paragraph",
        "html": "Remember the Sunfeast ad? The one where your face could be mapped onto someone else’s and boom you get featured in an advertisement with Shah Rukh Khan. Cadbury had a similar marketing campaign with its “NotACadburyAd” again giving innumerable SRK fans to flaunt their personal advertisements with him."
      },
      {
        "type": "image",
        "src": "/blog-img/df00.png"
      },
      {
        "type": "paragraph",
        "html": "Well you may or may not know this, but the technology that makes this possible is deep fake."
      },
      {
        "type": "paragraph",
        "html": "Yes, the same deep fake that has previously been notorious for ruining lives and giving life to salacious incentives."
      },
      {
        "type": "paragraph",
        "html": "Deep fakes, derived from the fusion of \"Deep Learning\" and \"Fakes,\" refer to images, videos, or audio that undergo manipulation via deep learning algorithms. These algorithms facilitate the mapping of one face onto another target, producing a convincing output set in the same context as the target. Additionally, they can extract facial expressions from a source input to generate a manipulated outcome."
      },
      {
        "type": "paragraph",
        "html": "The Sunfeast as well as Cadbury ad included a mapping of your face onto someone else’s face already in the ad. Whereas the Cadbury ad included Shah Rukh Khan branding your business, which basically included altering the portions of audio, modelled on his voice, and lip-syncing his video for the audio. Zomato’s “Mann Kiya, Zomato Kiya” ad which included Hrithik Roshan asking for food from a popular restaurant based on the city you were in, using dialogue replacement. Even Business Club used deep fakes in its introductory seminar in August 2023 where we showed a conversation between Barack Obama , Donald Trump and Joe Biden promoting Business Club."
      },
      {
        "type": "image",
        "src": "/blog-img/df02.png"
      },
      {
        "type": "paragraph",
        "html": "Deep fake isn’t just limited to faces or people, researchers from MIT deepfaked a whole city."
      },
      {
        "type": "image",
        "src": "/blog-img/df03.png"
      },
      {
        "type": "paragraph",
        "html": "Deepfaked Boston’s Back Bay neighbourhood by an AI model trained on images of Aleppo, by MIT Researchers"
      },
      {
        "type": "paragraph",
        "html": "Even the sharpest knife can butter up trouble in the wrong hands, and similarly, deep fakes can be wielded as potent tools of propaganda and misinformation. Instances like the fabricated video of Volodymyr Zelensky surrendering demonstrate how deep fakes can manipulate global geopolitics. With the rapid dissemination of information on social media, these tools can swiftly alter public perception, manipulate elections, and even incite violence."
      },
      {
        "type": "paragraph",
        "html": "The rise of deep fakes, convincing digital manipulations of public figures, poses serious threats to trust in digital content and personal security. MIT conducted experiments to gauge the level of deception caused by deep fakes, highlighting their potential for misuse in blackmail and scams like the Elon Musk crypto scam."
      },
      {
        "type": "paragraph",
        "html": "These manipulations, predominantly prevalent in the pornographic industry, blur the line between fact and fiction, leading to widespread skepticism and undermining the credibility of recorded media. Lawmakers worldwide grapple with the challenge of regulating deep fake technology, with the US government involving agencies like the FBI and DARPA to address the issue."
      },
      {
        "type": "paragraph",
        "html": "Detection methods, such as combining recurrent neural networks (RNNs) and convolutional neural networks (CNNs), offer promise in identifying deep fakes by discerning subtle inconsistencies. However, the rapid advancement of deep fake technology presents a continuous challenge, as newer models become increasingly sophisticated, surpassing detection capabilities. Despite current detection models boasting a 94.4% accuracy rate, the potential for carefully crafted deep fakes to evade detection remains a significant concern."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "But how do deep fakes actually work, from absolute basics all the way up?"
      },
      {
        "type": "paragraph",
        "html": "Deep fake uses a combination of Generative Adversarial Networks (GANs) and Auto-encoders."
      },
      {
        "type": "paragraph",
        "html": "Generative Adversarial Networks (GANs) are a groundbreaking and influential class of neural networks designed for generative modelling, a type of unsupervised learning. Introduced by Ian Goodfellow and his colleagues in 2014, GANs have revolutionised the field of artificial intelligence, particularly in tasks involving generating highly realistic images, videos, music, and even text."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Basic Concept"
      },
      {
        "type": "paragraph",
        "html": "The core idea behind GANs is relatively straightforward but profound. A GAN consists of two neural networks, the Generator and the Discriminator, which are trained simultaneously through a competitive process:"
      },
      {
        "type": "paragraph",
        "html": "Generator (G): This network learns to generate data (e.g., images) that resemble the real data. Its goal is to produce outputs indistinguishable from genuine data to the extent that the Discriminator cannot reliably tell the difference."
      },
      {
        "type": "paragraph",
        "html": "Discriminator (D): In contrast, the Discriminator learns to distinguish between the real data (from the training dataset) and the fake data produced by the Generator. Essentially, it acts as a critic that gets better and better at identifying what's real and what's not."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Training Process"
      },
      {
        "type": "paragraph",
        "html": "Training a GAN involves a delicate balance where the Generator and the Discriminator improve in tandem through an adversarial process, often described as a \"minimax\" game. Here's a simplified overview of the steps involved:"
      },
      {
        "type": "paragraph",
        "html": "Training the Discriminator: Initially, the Discriminator is trained with a batch of data containing both real and fake images (generated by the Generator). The goal is to maximise its ability to correctly label the images as real or fake."
      },
      {
        "type": "paragraph",
        "html": "Training the Generator: Next, the Generator is trained to fool the Discriminator. The Generator's output is fed to the Discriminator, and the Generator is updated based on how well the Discriminator was able to distinguish the fake data from the real data. The objective is to minimise the Discriminator's accuracy, thereby improving the Generator's ability to produce realistic data."
      },
      {
        "type": "paragraph",
        "html": "Iterative Improvement: This process is repeated in numerous iterations, with both networks improving over time. The Generator learns to produce increasingly realistic data, while the Discriminator becomes better at distinguishing real from fake. As studied earlier, the discriminator could be a standard CNN model that is trained to distinguish between real images and fake images as generated by the generator."
      },
      {
        "type": "image",
        "src": "/blog-img/df04.png"
      },
      {
        "type": "paragraph",
        "html": "Two types of losses are calculated, the generator loss and the discriminator loss, first a discriminator loss is calculated, and the discriminator is trained, and then the generator is trained."
      },
      {
        "type": "paragraph",
        "html": "As stated, we are in a minimax game and trying to minimise the losses."
      },
      {
        "type": "paragraph",
        "html": "We can write the loss as a function:"
      },
      {
        "type": "paragraph",
        "html": "V(D,G) = E"
      },
      {
        "type": "paragraph",
        "html": "x~Pdata(x)"
      },
      {
        "type": "paragraph",
        "html": "[log D(x)] + E"
      },
      {
        "type": "paragraph",
        "html": "z~Pnoise(z)"
      },
      {
        "type": "paragraph",
        "html": "[log (1 - D(G(z))]"
      },
      {
        "type": "paragraph",
        "html": "Here V is the loss for the model, E stands for expectation, first part is the discriminator loss independent of the generator x~Pdata(x) shows that the input is sampled from the input space distribution and its log loss is calculated whereas the second part which represents the discriminator loss dependant of the generator z~Pnoise(z) is the noise sampled from the distribution of noise (generally gaussian distribution), and its log loss is calculated, considering the fact that (y = 0) for the generator for this case."
      },
      {
        "type": "paragraph",
        "html": "For the discriminator, we want to maximise this since we want it to be the most accurate. (i.e value to be near 0). Whereas for the generator we want it to generate realistic output and thus we want to maximise the error of the discriminator. (i.e. value to be highly negative)."
      },
      {
        "type": "paragraph",
        "html": "Now we have two options, one is to maximise the discriminator loss D and then minimise the generator loss G and the other to minimise G and then maximise D:"
      },
      {
        "type": "paragraph",
        "html": "min"
      },
      {
        "type": "paragraph",
        "html": "G"
      },
      {
        "type": "paragraph",
        "html": "maxD V(D,G)= E"
      },
      {
        "type": "paragraph",
        "html": "x~Pdata(x)"
      },
      {
        "type": "paragraph",
        "html": "[log D(x)] +E"
      },
      {
        "type": "paragraph",
        "html": "z~Pnoise(z)"
      },
      {
        "type": "paragraph",
        "html": "[log (1 - D(G(z))]"
      },
      {
        "type": "paragraph",
        "html": "max"
      },
      {
        "type": "paragraph",
        "html": "D"
      },
      {
        "type": "paragraph",
        "html": "min"
      },
      {
        "type": "paragraph",
        "html": "G"
      },
      {
        "type": "paragraph",
        "html": "V(D,G)= E"
      },
      {
        "type": "paragraph",
        "html": "x~Pdata(x)"
      },
      {
        "type": "paragraph",
        "html": "[log D(x)] +E"
      },
      {
        "type": "paragraph",
        "html": "z~Pnoise(z)"
      },
      {
        "type": "paragraph",
        "html": "[log (1 - D(G(z))]"
      },
      {
        "type": "paragraph",
        "html": "Minimising G might inadvertently lead to inverse training of the discriminator, potentially compromising generation quality. Conversely, maximising D initially helps the generator understand the distinction between real and fake images, improving generation capabilities over time. This iterative process, alternating between training the discriminator and the generator, ideally results in the generator producing indistinguishable images."
      },
      {
        "type": "paragraph",
        "html": "Note: Taking multiple steps towards convergence for the discriminator model, as in mini-batch gradient descent or running a few epochs at a time is a better option, considering the fact that the discriminator would actually have a sense of what is real and what is fake after a few steps as compared to one and generator can actually improve as compared to worsening the discriminator* and so that we do not again run into the non-convergence issue mentioned above."
      },
      {
        "type": "paragraph",
        "html": "*An enhanced discriminator signifies the model's convergence, implying that further improvements to the generator could push the model closer to convergence. Conversely, an average discriminator suggests the model isn't yet converging. Training the generator at this stage might degrade the discriminator's performance, as there are numerous ways for it to worsen, making it a more probable outcome."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Generative Process:"
      },
      {
        "type": "paragraph",
        "html": "Random noise is sampled from a pre-set distribution and a generator network, could be convolutional layers, dense layers, auto-encoders, or even U-Nets are used."
      },
      {
        "type": "paragraph",
        "html": "Generally, the random noise given as input is smaller then the output size and is present just to induce variation in the generations, and could come from the motivation that while drawing random thoughts, events influence it even for humans."
      },
      {
        "type": "paragraph",
        "html": "A model trained with this architecture will only produce one type of output, but if we want it to be trained on multiple types, then we can use an image/text embedding as input for the generator as well."
      },
      {
        "type": "paragraph",
        "html": "The reason why GANs are inherently better than U-Nets, CNNs, and other generative models is their ability to not train on direct losses but on understanding the implicit representations of both the generative and discriminative part and use them as adversarial of one another to generate images that realistic instead of images that match the output. As stated before, provided enough computing power it could ideally lead to infinite generation capabilities."
      },
      {
        "type": "paragraph",
        "html": "For normal generative models, the process of learning on custom-defined loss functions and matching on input images from a given dataset often leads to low sharpness of the image and very averaged-out features, of the ones present in the training set. This problem is not present in GANs, since they allow multiple answers, as compared to other networks."
      },
      {
        "type": "image",
        "src": "/blog-img/df05.png"
      },
      {
        "type": "paragraph",
        "html": "An example of the low sharpness output for MSE models for the next video frame prediction, because of averaging out predictions from training cases. GANs can predict more accurately because their training is not based on given data loss, but on what could be a suitable prediction for the discriminator."
      },
      {
        "type": "image",
        "src": "/blog-img/df06.png"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Generating Deep Fakes:"
      },
      {
        "type": "image",
        "src": "/blog-img/df07.png"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "But How are deepfakes generated?"
      },
      {
        "type": "paragraph",
        "html": "Two different encoder networks are trained, one to generate faces of A and another for B. Then the encoded versions of image A and B are switched between the networks, this results in encoder 1 generating image of B with face of A and vice versa for encoder 2."
      },
      {
        "type": "paragraph",
        "html": "This encoder-decoder network could be a U-Net and the output can further be paired with a discriminator network, thus training the whole network as a GAN, further improving performance."
      },
      {
        "type": "paragraph",
        "html": "This type of deepfake architecture has a problem, which is that networks with the same architectures might have different ways/methods of final representation, i.e. different ways of encoding, hence it is better to use a unified encoder network and separate decoder networks."
      },
      {
        "type": "paragraph",
        "html": "Further predictive masks can be used to highlight regions which need more attention to detail and then the process of reconstruction and can be used to guide the discriminator network on where to zero in while detecting flaws. For the reconstruction part the masked part can be fed into a network trained to just reconstruct the facial features and expression, instead of the whole image."
      },
      {
        "type": "image",
        "src": "/blog-img/df08.png"
      }
    ]
  },
  {
    "slug": "economic_implementation",
    "title": "Economic Impacts of Arctic Cap melting",
    "subtitle": "",
    "category": "Economics",
    "date": "April 10, 2018",
    "hero": "/blog-img/Glacier.jpg",
    "excerpt": "A pair of stealth submarines head out from the Canadian island of Yukon, heading east into the open Arctic ocean. They set a course for an unusual underwater ridge, named after the",
    "blocks": [
      {
        "type": "paragraph",
        "html": "A pair of stealth submarines head out from the Canadian island of Yukon, heading east into the open Arctic ocean. They set a course for an unusual underwater ridge, named after the Russian polymath, Lomonosov. Their motive behind this move is fairly simple – to obtain samples of the continental shelf. They are trying to use these samples to prove to the United Nations Convention on the Law of the Sea (UNCLOS) that the Lomonosov Ridge is a natural prolongation of Canada’s land. Recognized possession of the continental shelf gives the owner rights to the ocean, to the fish swimming around it and to the vast reserve of minerals that may lie below or on the seabed. \nThe submarines are carrying patriotic Canadian military men. Under the cover of darkness, they attempt to try and slip past a submarine of the Russian Coast Guard, there to prevent just such an incursion. It’s a precarious move. They will plant their flags on this seabed of Canadian territory. But, overpowered by the sheer preparedness of the Russians in the Arctic, they are intercepted and captured. The Canadians respond to the capture of their military men by dispatching ships from their nearest military base, Nunavut, only to be met with warnings from the far superior Russian presence in the Arctic, powered with six nuclear ice-breakers and several more military bases. Provoked by the move, Canada seeks the United States’ help. Denmark then realizes now is a perfect time to reclaim some lost territory in the region, with the situation rapidly escalating…"
      },
      {
        "type": "image",
        "src": "/blog-img/country.png"
      },
      {
        "type": "heading",
        "level": 4,
        "text": "The five Arctic Ocean countries – Denmark, Russia, Canada, Norway and the United States"
      },
      {
        "type": "paragraph",
        "html": "It’s only a scenario and even as I write this, there are forces pushing for greater share of the Arctic Ocean like never before. Various governments are working on ways to prevent this situation from ever playing out. Why now? What has caused this tectonic shift in governments’ positions on the Arctic Ocean? Why are they vying for underwater seabeds in a region as insignificant as the Arctic? The answer is simple – Global Warming, and the ever-enticing prospect of oil. Over the past fifty years, global warming has caused fifty percent of the Arctic ice cap to melt away. This breakup of Arctic ice has sent polar bears southward and onto land, signifying a drastic change in the Arctic and concurrently, in the political environment as well."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "ONGOING POLITICAL SITUATION"
      },
      {
        "type": "paragraph",
        "html": "Currently, Canada claims full jurisdiction of the Northwest Passage as part of its territorial waters, which allows them to charge a toll to other nations for traversing through them. The United States and the EU dispute Canada’s claim and are also against Russia’s charging for passage through the Northern Sea Route. There are also maritime border disputes between Russia and the United States. These disputes though, may all be settled peacefully. The conflict over an area in the Barents Sea between Russia and Norway encompassed everything from fishing rights to the oil and gas deposits, which were estimated to be thirty-nine million barrels. Russia, with extraordinary prescience, predicted that it will need Norwegian assistance in drilling in the Arctic and settled amicably.\nThe real reason for conflict arises with the continental shelf, which is the seabed and subsoil areas that can be proved to be an extension of the natural landmass of a given country. This is the rationale behind the conflict between Canada and Russia over Russia’s claims of the Lomonosov Ridge, shown in the figure."
      },
      {
        "type": "image",
        "src": "/blog-img/Lomonosov.jpg"
      },
      {
        "type": "heading",
        "level": 4,
        "text": "The Lomonosov Ridge - which countries are trying to prove is a natural extension of their continental shelf, in hope of access to untapped natural resources"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "UNDERWATER RICHES"
      },
      {
        "type": "paragraph",
        "html": "There could be three factors in terms of resources to explain why countries stand to benefit tremendously from their claims in the Arctic."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Oil, the most significant factor and almost always reason for conflict"
      },
      {
        "type": "paragraph",
        "html": "The U.S Geological Survey estimates that the Arctic Ocean contains 22 percent of the World’s remaining oil and gas deposits. The burning of fossil fuels caused the sudden climate change and led to melting of the Arctic ice cap, thereby making its vast deposits of oil and gas accessible for the first time in world history. It is said that the territory claimed by Russia alone holds up to 586 billion barrels.  At $60 a barrel, that’s almost $35 trillion worth of oil. The world consumes around 90 million barrels of oil a day and so the estimated Russian deposits could essentially keep the entire planet running for almost eighteen years."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Freshwater fish"
      },
      {
        "type": "paragraph",
        "html": "The fishing stocks represent another windfall with 25 percent of the world’s whitefish, from the cod in the Barents Sea to the pollack in the Russian Far East. The Atlantic has been so fished out of cod that great fishing towns are practically moribund."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Minerals"
      },
      {
        "type": "paragraph",
        "html": "Geological surveys indicate that the Arctic seafloor contains abundant high-grade copper, zinc, diamonds, gold, silver and platinum."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "NEW SHIPPING ROUTES"
      },
      {
        "type": "paragraph",
        "html": "Estimates of the wealth the Arctic holds clearly vary widely, even wildly. Partly this is due to scarcity of information. Still, two things seem reasonably certain. One is that even the most conservative estimates of the gas and oil deposits make them attractive even in the worst of markets. The other is that the melting of the Arctic ice cap has opened the fabled, long-sought Northwest Passage across the top of Canada to commercial shipping, making it a “Trans-Arctic Panama Canal”. Russia’s equivalent, the Northern Sea Route (NSR) has already been compared to the Suez Canal, with which it intends to compete.\nThere are two main advantages to these two new shipping routes :"
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Shorter is cheaper\n                            The Northern Sea Route reduces a voyage from Hamburg to Yokohama from 18,350 kilometers to 11,100. Canada’s direct Northwest Passage too cuts 25 percent off the distance, with proportionate savings in fuel and labour costs, although the insurance costs could run higher due to the additional perceived risk.",
          "Reduced Carbon Dioxide Emissions\n                            The shorter routes also imply reduced carbon dioxide emissions. The pirate-infested strait of Malacca, on the route between Europe, the Suez Canal, the oil-exporting countries and the busy ports of East Asia can be avoided."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "WILL THE ARCTIC’S POTENTIAL WEALTH BECOME MOOT?"
      },
      {
        "type": "paragraph",
        "html": "Being the mysterious behemoth that the Arctic is, the popular perception of its wealth can in fact lead to a rather anticlimactic conclusion, for three primary reasons"
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Drilling in the Arctic could be unprofitable\n                                   The vast gas and oil reserves may prove to be more expensive than anticipated to extract. With the price of oil beginning to show signs of weakness again due to strong reports of US shale oil activity, the price of oil may stay low for a long time, rendering profitable extraction in the Arctic improbable. In the meantime, breakthroughs in renewable energy may make oil less necessary altogether.",
          "Safety of the new trade routes\n                                   The sea lanes over Russia connecting Asia and Europe may also not prove to be as lucrative as anticipated. The menacing unpredictability of the weather may impose restrictions on how expansive the shipping season can actually be. A few accidents in the region could spark concern from investors and insurers alike, leading to skyrocketing premiums.",
          "Environmental concerns\n                                    The Arctic was an ecological crime scene between 1955 and 1990, with 138 nuclear tests conducted. 14 nuclear reactors were simply dumped into the Arctic waters. Studies show that when the ocean floor is drilled, there is a danger of disintegrating a vast portion of the Soviet Union’s irresponsible nuclear legacy, threatening to contaminate close to a quarter of the world’s Arctic coastlines."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "THE GEOPOLITICAL STANDPOINT"
      },
      {
        "type": "paragraph",
        "html": "The shortest distance between the United States and USSR for strategic bombers was over the North Pole. If the possibility of war arises, whoever controls the Arctic will have a vital advantage. Russia has been indulging of late, with the annexation of Crimea and carrying out extensive military exercises in the Arctic. It has re-equipped old Soviet bases and tested the first of its new-generation rockets, called the Angara. Sweden spent the better part of Summer 2014 searching for a Russian submarine suspected of slipping into its territorial waters."
      },
      {
        "type": "paragraph",
        "html": "With the uncertain promise of fabled wealth, it is impossible to predict what the future holds in relation to the Arctic, but one thing is certain,\n                           “The Arctic is just an ocean, governed by the law of the sea”\n                           as said by the Norwegian Foreign Minister, implying that the treasures of the Arctic Ocean and any related disputes are the exclusive business of the five nations with an Arctic coastline. The decisions taken by the five countries would have implications for countries spread over the entire globe."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "CONCLUSION"
      },
      {
        "type": "paragraph",
        "html": "It is a perverse paradox that climate change may result in the discovery of copious amounts of oil and gas reserves, the ramifications of which could be far-reaching, both environmentally and geopolitically. For instance, if Russia contrives a favourable deal, the shifting of the power axis toward the East would be accelerated, leading to a rethink of power distribution in global organizations. Although it is impossible to have the prescience to foresee the events that may unravel in their entirety, it is safe to say that if countries can navigate through the territorial concerns and stake their respective claims without particularly infringing upon others’, the Arctic in all its might, could be very, very propitious for the World economy."
      }
    ]
  },
  {
    "slug": "intoconsult",
    "title": "Peek into a consultant’s life",
    "subtitle": "The workflow of a consultancy project",
    "category": "Consultancy",
    "date": "September 04, 2015",
    "hero": "/blog-img/intoconsult.jpg",
    "excerpt": "Consulting is one of the most awe-inspiring fields out there. Entry-level salaries are famously high, \nand the hours infamously long. The big firms; Bain, McKinsey, BCG are well kn",
    "blocks": [
      {
        "type": "paragraph",
        "html": "Consulting is one of the most awe-inspiring fields out there. Entry-level salaries are famously high, \nand the hours infamously long. The big firms; Bain, McKinsey, BCG are well known, and the job is\nwidely considered to be challenging and prestigious."
      },
      {
        "type": "paragraph",
        "html": "Most people understand that consultants solve problems and help\nclients with whatever business goals they have and to do that these guys travel, go to\nmeetings, make documents and file summaries. Despite all that, all but few people seem to have\na basic understanding of what exactly it is that consultants do during the entire engagement with\na particular client."
      },
      {
        "type": "paragraph",
        "html": "This brings us back to the age old question, often used to mock consultants, ‘What the heck does a\nmanagement consultant do?’. ‘How do fresh college graduates solve problem that experienced C-level\nbusinessmen can’t?’"
      },
      {
        "type": "paragraph",
        "html": "The generic answer would be 'They Solve Business Problems', but that statement although not\nincorrect, is over simplified. Let's explain this by walking you through the entire process."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Engagement Assignment"
      },
      {
        "type": "paragraph",
        "html": "This is where the work starts. You are assigned to work with a particular client on a specific \nbusiness problem. Staffing patterns vary widely across different companies and even across\ndifferent offices of the same company. Generally, as a new consultant, you get staffed to work on\ndifferent industries for the first few years of your career."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Familiarising yourself to the industry"
      },
      {
        "type": "paragraph",
        "html": "Since most of the time a consultant is diving head first into an industry they know little about,\nthe importance of familiarising yourself to the industry is paramount. Most of the well\nestablished consulting firms have large databases of documents specifically designed to help you\nwith this task."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Gathering basic data and insights"
      },
      {
        "type": "paragraph",
        "html": "After familiarising yourself to the industry, you look at the current market trends, industry specific developments, gather basic data about how the major industry players are performing, what problems they are facing etc. Basic industry dynamics like supplier and buyer dynamics also need a little reading up on."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Discussing objectives with your engagement manager"
      },
      {
        "type": "paragraph",
        "html": "An engagement manager is often the immediate reporting senior in most of the consulting firms’\norganisational hierarchy. You schedule a meeting with them to align your views and goals with\ntheirs for an particular engagement. This is generally the first time you come face-to-face with the\nnuances of the problem faced by your client."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "In-depth study of the problem"
      },
      {
        "type": "paragraph",
        "html": "After the meeting with the engagement manager, you have the work cut out for you. Armed with the\nindustry insights that you have gathered, you start analysing the problem and breaking it into small\nmanageable chunks. You scan the firm’s extensive internal knowledge database and study reports\nby independent parties to prepare yourself for the client meeting ahead."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Meeting the client on the client site"
      },
      {
        "type": "paragraph",
        "html": "Most people know that consultants travel a lot and reason behind it is that many times most of the work is done on the client site itself. Getting to know the client side team and key contact points is also one of many important tasks that are accomplished at this stage."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Getting a running hypothesis"
      },
      {
        "type": "paragraph",
        "html": "By this time you have a pretty good idea about what the problem at hand is. You often use your logical reasoning and business acumen to make a list of results that you can expect at the end of the engagement."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Networking with the people"
      },
      {
        "type": "paragraph",
        "html": "Consultants are often the mouthpieces of a remarkably extensive and efficient workforce at the\ndisposal of any prominent consulting firm. At this stage, you search for projects that were done by\nother consultants in the past which tackled similar problems. You also start giving directives to the\nin-house market research team to provide you with useful data."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Creating a ghost deck"
      },
      {
        "type": "paragraph",
        "html": "'Ghost' decks are used to align on what the end product will look like and to minimise wasted\nwork. They go by different names in different firms; ghost, shell and skeleton being the most\npopular euphemisms."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Interviewing key personnel"
      },
      {
        "type": "paragraph",
        "html": "With the consultant being the face of a large group of supporting staff, it hardly comes as a\nsurprise that routine work also involves interacting with key people related to the problem. Your\ndeck also helps in identifying areas that might need more work. Thus keeping your workflow\nefficient and effort consistent."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Iterations of the the deck"
      },
      {
        "type": "paragraph",
        "html": "By this time in the engagement, all the data starts to pour in, models start churning out results and your final deliverable starts taking its final form. Through the multiple iterations, the deck slowly starts to reflect all the work that you have done."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Final presentation and hand over process"
      },
      {
        "type": "paragraph",
        "html": "This stage marks the end of your work at the client side. You present your findings to the top\nmanagement brass of the company that hired you and advise them on the most effective ways of\nsolving the problem at hand. After this, all the related documents are handed over to the concerned\nauthorities and the process of implementing the suggestions gets underway."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Summarising your work"
      },
      {
        "type": "paragraph",
        "html": "At this stage you make documents summarising your work and adding more unique information to\nthe firm's internal database and file it appropriately for future use. All such documents are generic in\nnature and will prove to be a good starting point to another consultant going through a similar\nengagement in the future. With this step you complete your work on the current engagement and\nare ready for a new engagement in yet another unknown industry."
      },
      {
        "type": "paragraph",
        "html": "So, as you can see, consultants are in essence metaphorical filters that connect complicated client\nproblems with the back end team of knowledgeable experts, specialist teams and documentation; making our world even more efficient one engagement at a time."
      },
      {
        "type": "paragraph",
        "html": "Below is a video explaining the workflow using the example of the cement industry:"
      }
    ]
  },
  {
    "slug": "Intro_to_economics",
    "title": "Intro to Basic Economics",
    "subtitle": "",
    "category": "Economics",
    "date": "September 5, 2014",
    "hero": "/blog-img/GettyImages-1127256104%20(1).jpg",
    "excerpt": "What do you understand by the term Economics?",
    "blocks": [
      {
        "type": "paragraph",
        "html": "What do you understand by the term Economics?"
      },
      {
        "type": "paragraph",
        "html": "Economics is the science of scarcity.Studying how we manage our resources in the production of goods and services to achieve collective betterment.\n                        In economics, we optimize our resources for the production of goods and services."
      },
      {
        "type": "paragraph",
        "html": "Often confused: Economics or finance?"
      },
      {
        "type": "paragraph",
        "html": "Economics is often confused with finance as money is a resource that can be used to quantify   all other resources. While finance only focuses on wealth management, economics accounts for factors such as production and supply."
      },
      {
        "type": "image",
        "src": "/blog-img/Screenshot%202024-09-05%20101535.png"
      },
      {
        "type": "paragraph",
        "html": "BUSINESS &amp; ECONOMICS"
      },
      {
        "type": "paragraph",
        "html": "Any business’ penultimate aim is to maximize shareholders’ returns and create value.\t\n                        You as a business enthusiast should know how the background instruments of an economy work to optimize operations and create maximum value by the most efficient use of resources."
      },
      {
        "type": "paragraph",
        "html": "WHAT IS VS WHAT SHOULD BE"
      },
      {
        "type": "image",
        "src": "/blog-img/Screenshot%202024-09-05%20132735.png"
      },
      {
        "type": "paragraph",
        "html": "The Concept of a Market in Economics"
      },
      {
        "type": "paragraph",
        "html": "A market, in its most fundamental sense, is a place where buyers and sellers come together to exchange goods, services, or resources. While traditionally, markets were physical locations like bazaars, shopping centers, or stock exchanges, the concept in economics is much broader and more abstract."
      },
      {
        "type": "paragraph",
        "html": "The Nature of Markets in Economics"
      },
      {
        "type": "paragraph",
        "html": "In modern economics, a market is not necessarily a physical space. It is better understood as the entire system of interactions between buyers and sellers where goods, services, or resources are exchanged. This includes all the processes of pricing, supply, and demand that take place within a particular market. These interactions determine the value of goods and services, and influence the allocation of resources in an economy."
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Regulated markets are governed by rules and regulations set by governments or other authorities to ensure fairness, prevent monopolies, protect consumers, and promote economic stability. Examples include stock markets, where financial transactions are closely monitored, or the labor market, which may be subject to minimum wage laws and employment standards.",
          "Unregulated markets operate with little to no oversight. Transactions are driven solely by supply and demand without external intervention. While unregulated markets can foster innovation and efficiency, they can also lead to market failures, exploitation, or inequity, as seen in some informal or black markets."
        ]
      },
      {
        "type": "image",
        "src": "/blog-img/Screenshot%202024-09-05%20101553.png"
      },
      {
        "type": "paragraph",
        "html": "Adam Smith’s Invisible Hand"
      },
      {
        "type": "paragraph",
        "html": "The invisible hand is a metaphor that illustrates how, in a free market economy, individuals acting in their own self-interest unintentionally contribute to the overall well-being of society. This concept suggests that when people pursue their personal goals, such as profit or personal satisfaction, they inadvertently support a system of mutual interdependence. In this system, the actions of individuals help allocate resources efficiently, promote innovation, reduce price  and encourage competition. As a result, the collective actions of these self-interested individuals lead to economic growth, stability, and the provision of goods and services that benefit society as a whole."
      },
      {
        "type": "paragraph",
        "html": "The invisible hand represents the idea that free markets, when left to operate without excessive interference, have a natural ability to self-regulate and harmonize individual pursuits with the broader public interest. This all has a fancy jargon called laissez faire."
      },
      {
        "type": "paragraph",
        "html": "Microeconomics deals with the behavior of individual economic units-consumers, firms, workers and investors- as well as the markets consisting of them. This approach is called bottom-up as we first loom at individuals who then add up to create the larger picture."
      },
      {
        "type": "paragraph",
        "html": "Macroeconomics deals in aggregate economic variables such as growth rate of national output, interest rates, unemployment, and inflation. It is called a top down approach as we start by looking at the large picture (the entire economies)."
      },
      {
        "type": "paragraph",
        "html": "MACROECONOMICS"
      },
      {
        "type": "paragraph",
        "html": "The circular flow of income"
      },
      {
        "type": "paragraph",
        "html": "The circular flow of income is a circular flow model which shows how different agents of an economy such as goods, money and services interact, breaking things down in a very simplified manner."
      },
      {
        "type": "paragraph",
        "html": "There are many ways to look into the circular flow of income:"
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Two sector model",
          "Three sector model",
          "Four sector model",
          "Five sector model"
        ]
      },
      {
        "type": "image",
        "src": "/blog-img/Screenshot%202024-09-05%20101618.png"
      },
      {
        "type": "paragraph",
        "html": "The Two Sector Model consists of firms and household sectors. Firms are the producers of goods and services in an economy. They do so by using factors of production provided by the household sector which in return receive income from the firms in terms of rent, wages, interest and profits. Firms earn revenue from selling their goods and services to the households."
      },
      {
        "type": "paragraph",
        "html": "The four factors of production are land, labour, capital and entrepreneurship. These four factors are required by the firms for production and are supplied by the household sector."
      },
      {
        "type": "paragraph",
        "html": "The Three Sector Model consists of firms, households and the governments. In such a model the government can act as a consumer and a producer. In India PSUs act as producers, much like private firms. However they are owned and operated by the government. Here, the government earns by collecting taxes from firms and households. These can be income tax, property tax, corporate tax etc. It then uses the tax revenue to spend on welfare projects, subsidies, infrastructure projects, thus injecting money back into the economy."
      },
      {
        "type": "paragraph",
        "html": "The Four Sector Model includes foreign imports and exports along with the previous sectors. In such a model the money is leaked out of the economy in the form of purchases made on foreign imports, instead of domestic goods. Corresponding to this leakage that is import, there can be an injection based on the possibility of exporting domestic goods to foreign markets."
      },
      {
        "type": "paragraph",
        "html": "The Five Sector Model includes banks and financial sectors additionally. Money is deposited into banks as savings. There will be decline in the sale of goods of the value of the money deposited as savings, hence a leakage. An injection is made in the form of investments to firms to compensate this leakage by savings."
      },
      {
        "type": "paragraph",
        "html": "Gross Domestic Product"
      },
      {
        "type": "paragraph",
        "html": "The circular flow of income is used to estimate key economic indicators such as gross domestic product, national income, and aggregate demand."
      },
      {
        "type": "paragraph",
        "html": "GDP is the total income of an economy. It is the market value of all final goods and services produced within the domestic boundaries of a country in a specified period of time."
      },
      {
        "type": "paragraph",
        "html": "GDP(Y) = Consumption (C)+ Investment (I) + Government Expenditure (G) + Net Export (X-M)"
      },
      {
        "type": "paragraph",
        "html": "However, GDP measures only the economic activity within a countries borders, failing to account for income earned by residents from abroad or income earned within the country by foreign entities.\n                        Gross National Product (GNP) measures some of the limitations of GDP, particularly in relation to income from abroad."
      },
      {
        "type": "paragraph",
        "html": "GNP = GDP +Net factor income earned from abroad"
      },
      {
        "type": "paragraph",
        "html": "Inflation"
      },
      {
        "type": "paragraph",
        "html": "It is another key economic concept that directly impacts measures like GDP, GNP and overall economic well being. Inflation refers to the gradual increase in price leels of goods and services in an economy over a period of time. As inflation rises each unit of currency buys fewer goods, effectively decreasing the purchasing power of money."
      },
      {
        "type": "paragraph",
        "html": "Shrinkflation"
      },
      {
        "type": "paragraph",
        "html": "Shrinkflation is the practice of reducing the size, quantity, or quality of a product while maintaining the same price. This allows companies to cope with rising production costs without visibly increasing prices, though consumers end up paying more per unit of the product."
      },
      {
        "type": "paragraph",
        "html": "Hyperinflation"
      },
      {
        "type": "paragraph",
        "html": "Hyperinflation is an extremely high and typically accelerating rate of inflation, often exceeding 50% per month. It is a rare and extreme scenario where prices increase rapidly and uncontrollably, leading to a collapse in a country’s currency value.Zimbabwe experienced one of the most extreme cases of hyperinflation in the 2000s, with inflation rates reaching billions of percent. The Zimbabwean dollar became so devalued that it was eventually abandoned in favor of foreign currencies."
      },
      {
        "type": "paragraph",
        "html": "MICROECONOMICS"
      },
      {
        "type": "paragraph",
        "html": "Understanding Demand and Supply in the Commodity Market"
      },
      {
        "type": "paragraph",
        "html": "Demand and Supply Basics"
      },
      {
        "type": "paragraph",
        "html": "Imagine you're at a farmers' market. The price of apples will depend on how many people want to buy them (demand) and how many apples are available (supply). When demand increases, prices rise. If supply increases, prices drop. This balance is at the heart of every market."
      },
      {
        "type": "paragraph",
        "html": "Supply and Demand Curve"
      },
      {
        "type": "image",
        "src": "/blog-img/Screenshot%202024-09-05%20101632.png"
      },
      {
        "type": "paragraph",
        "html": "Elasticity:"
      },
      {
        "type": "paragraph",
        "html": "Elasticity measures how much the quantity demanded or supplied responds to price changes."
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Elastic Demand: Luxury goods, like designer handbags, often see significant drops in demand if prices rise even a little.",
          "Inelastic Demand: Think of essential goods like gasoline. Even with price increases, people still need to buy it."
        ]
      },
      {
        "type": "paragraph",
        "html": "Elasticity Formula:"
      },
      {
        "type": "paragraph",
        "html": "Elasticity of Supply =  % change in quantity supplied / % change in price"
      },
      {
        "type": "paragraph",
        "html": "Economic Surplus: Who Benefits?"
      },
      {
        "type": "paragraph",
        "html": "Economic surplus is the difference between what consumers are willing to pay and what they actually pay (consumer surplus) and the difference between what sellers receive and their minimum acceptable price (producer surplus). Imagine a graph where consumer surplus is the area above the price level and below the demand curve, while producer surplus is below the price and above the supply curve."
      },
      {
        "type": "paragraph",
        "html": "In a well-functioning market, both consumers and producers benefit, maximizing total economic surplus."
      },
      {
        "type": "image",
        "src": "/blog-img/Screenshot%202024-09-05%20101644.png"
      },
      {
        "type": "paragraph",
        "html": "How Economics Guided Resource Allocation for the Greater Good During Wartime"
      },
      {
        "type": "paragraph",
        "html": "During the Cold War, the USA and Russia recognized that they were depleting their limited resources by maintaining vast arsenals of warheads. To address this, economists from both nations devised a strategic approach based on game theory. The strategy involved one country reducing its nuclear arsenal at the end of each year, with the expectation that the other country would reciprocate. If both countries mirrored each other's actions, the cycle would continue, leading to significant reductions in nuclear stockpiles. This iterative process of mutual reductions ultimately saved both nations billions of dollars, allowing them to reallocate resources more productively."
      },
      {
        "type": "image",
        "src": "/blog-img/Screenshot%202024-09-05%20101655.png"
      }
    ]
  },
  {
    "slug": "jayalalithaa",
    "title": "Jayalalithaa’s Demise: End of an era",
    "subtitle": "End of an era",
    "category": "Consultancy",
    "date": "December 21, 2016",
    "hero": "/blog-img/jayalalithaa.jpg",
    "excerpt": "Deaths of movie stars and politicians tend to pull out crowds in large amounts  but seldom do deaths spread  such deep sorrow and mourning over masses like  the death of Tamil Nadu",
    "blocks": [
      {
        "type": "paragraph",
        "html": "Deaths of movie stars and politicians tend to pull out crowds in large amounts  but seldom do deaths spread  such deep sorrow and mourning over masses like  the death of Tamil Nadu Chief Minister and AIADMK supremo J Jayalalithaa. An award winning actress created a legacy of her own but on a very different front than expected. The actress had given up a stellar acting career in favor of helping the poor and hence the tears and the pain on the faces was very real.  The five time Chief Minister of Tamil Nadu who was popularly known as “Amma” had combined welfare economics with  market led neo liberal policies helping Tamil Nadu become the state with the second highest per capita product trailing only to Maharashtra. The list of her achievements is a rather long one as she took AIADMK to back to back election wins making them the first party to do so in 28 years. She might have achieved so much in life but the  creation of the “Amma” brand is perhaps her shining star."
      },
      {
        "type": "paragraph",
        "html": "She rose to power for the first time in 1991,the same year that witnessed India open it’s gates to industrialization and globalization. As a woman of strong character and clear vision she transformed   Tamil Nadu into  a liberalized economy, to the extent that the state could be called the “Detroit of India”.  We take a look at her journey over the years as we delve into a woman’s life who shall forever remain a glorious part of Indian politics."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Present Scenario"
      },
      {
        "type": "paragraph",
        "html": "It’s safe to say that today Tamil Nadu is one of the most prosperous states of India.We take a look at the numbers to support the notion and  to understand just how far has the state come under Amma’s reign."
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Tamil Nadu has been ranked as the most economically free state in India by the Economic Freedom Rankings for the States of India.",
          "It ranks first among the states in terms of the number of factories and industrial workers and boasts the second largest economy in India with a current GSDP of ₹13,842 billion(US$210 billion).",
          "The per capita GDP of Tamil Nadu was $3,000 in the year 2014–15, the third highest in India and over 50% of the state is urbanized, accounting for 9.6% of the urban population  while  a mere  6% of India's total population resides there.",
          "It is ranked first among Indian states in terms of exporting and operational SEZ which showcases its efficiency and productivity."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Policies"
      },
      {
        "type": "paragraph",
        "html": "Amma worked meticulously on all fronts and ensured growth in all sectors be it industries , social welfare or agriculture. We take a walk through her policies and actions in a detailed manner for all the different sectors:"
      },
      {
        "type": "list",
        "ordered": true,
        "items": [
          "Social Welfare\n                                    \n                                        Over the years, Amma developed a close relationship with the people of Tamil Nadu which was visible from the fact that the entire state went into mourning past her death, a sight that reflected the number of lives she had touched in her journey. One of the major reasons for her popularity were the welfare schemes that were implemented during her tenure.\n                                    \n                                    \n                                        \n                                            \n                                                Amma Unavagam\n                                                \n                                                    Launched two years ago, Amma Unavagam (canteen) has unanimously been celebrated for successfully providing healthy meals at nominal rates, garnering praise from the poor and daily labourers. An idli at Rs.1, plate of curd rice at Rs.3 and sambar rice at Rs.5 – the prices  put a smile on countless faces who could otherwise afford so little. The Chennai Corporation runs these canteens across the city through women’s self-help groups which alleviates these women through employment.  The success of the “Amma canteen” triggered the launch of the Amma brand.  Amma cement, Amma water were some of the many food and industry products that were made available to the poor at nominal prices. The lower classes also benefitted from schemes that provided table fan, mixer and grinder etc for free.\n                                                \n                                            \n                                            \n                                                The Cradle baby scheme\n                                                \n                                                    Amma believed in working for the poor and was never shy of making bold decisions and she proved the same through this welfare scheme which allowed mothers to anonymously hand over their newborn children to the government, which would take care of them or give them up for adoption.The State was reeling under female foeticide and gender-based abortions were rampant and this move put an end to the horrific practises that were prevalent.",
          "Automobile Industries\n                                    \n                                        Today, Tamil Nadu is one of the top 10 automobile hubs in the world but the picture was completely different when Amma had taken over. Chennai at present has the capacity to produce about 1.4 million cars a year, or three cars every minute.\n                                    \n                                    Credits:http://www.isc.hbs.edu/   \n                                    \n                                        \n                                            \n                                                It was under Amma’s first tenure that Ford Motor Company forayed into India in 1995. Ford's decision to build a base in Chennai was a breakthrough for the automobile industry in Tamil Nadu.\n                                            \n                                            \n                                                The Tamil Nadu government led by Amma signed a Memorandum of Understanding with five automobile majors in 2012  with an investment of  ₹ 5,700 crore to create 9,530 jobs.\n                                            \n                                            \n                                                The Tamil Nadu Automobile and Auto Components Policy 2014, the first-of-its-kind automobile policy in 2014 was another one of Amma’s jewels as the policy aims to make Chennai one of the top five centres in the world in the automobile and components space.",
          "Solar Energy\n                                    \n                                        Amma planned to invest a whooping Rs. 4126 crore worth in the energy sector with the objective of attaining energy security and reducing carbon emissions, pushing Tamil Nadu as a solar hub. She aimed to generate 3000 MW of solar energy by 2015 to pave the way towards a cleaner and efficient future. The scheme was a commendable attempt  to encourage indigenous solar manufacturing units in the state, and also promote Research and Development in the solar energy sector and hybrid systems."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "FUTURE GOALS - Vision 2023"
      },
      {
        "type": "paragraph",
        "html": "Amma was known for her boldness and determination to take on any and all challenges but perhaps the most audacious of all her projects was The Vision Tamil Nadu 2023 which was launched  on March 22, 2012. The Vision was to become India’s most prosperous and progressive state, one that is free from poverty, and one where its people have access to all the basic amenities of a modern society so they are able to live in harmonious engagement with the environment and with the rest of the world."
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Key Outcomes Expected\n                                \n                                    \n                                        The per capita income of TN’s residents will reach $ 10,000 per annum (at 2010 prices) by 2023 - in line with that of Upper Middle Income countries.\n                                    \n                                    \n                                        TN would attain a high standard of social development , with the Human Development Index of the state rising to match those of developed countries by 2023.\n                                    \n                                    \n                                        TN would provide its residents high quality infrastructure all over the state that can stand at par with the best in the world.",
          "Vision 2023 targets\n                                \n                                    \n                                        Vision 2023 envisages infrastructure investment of Rs. 15 lakh crore.\n                                    \n                                    \n                                        Infrastructure spending as a percentage of GSDP is expected to rise from the current level of 5% to 11.5% by 2023.\n                                    \n                                    \n                                        42% of financing for infrastructure is expected from the private sector."
        ]
      },
      {
        "type": "image",
        "src": "/blog-img/bar.png"
      },
      {
        "type": "paragraph",
        "html": "Credits: http://www.tnidb.tn.gov.in/"
      },
      {
        "type": "table",
        "rows": [
          [
            "Outcome Expected",
            "Strategies"
          ],
          [
            "1. Economic Prosperity",
            "2. Inclusive Growth",
            "Increasing the share of manufacturing"
          ],
          [
            "Making SMEs vibrant"
          ],
          [
            "3. Health for all",
            "4. World Class Infrastructure",
            "TN: The Knowledge Capital and Innovation Hub"
          ],
          [
            "Specialisation in service offerings"
          ],
          [
            "5. Healthy Investment Climate",
            "6. Knowledge Hub and Innovation Capital",
            "Thrust on skill development"
          ],
          [
            "Thrust on social welfare projects for inclusive growth"
          ],
          [
            "7. Peace Security and Prosperity",
            "8. Nurturing Heritage and Preserving Ecology",
            "Improving agricultural productivity"
          ],
          [
            "Transforming 10 cities into world class cities"
          ],
          [
            "9. Protection against vulnerability",
            "10. Improving quality of institutions and governments",
            "Develop signature infrastructure projects"
          ],
          [
            "Promote PPP in infrastructure project creation and service provision"
          ]
        ]
      },
      {
        "type": "paragraph",
        "html": "Every sector has been given importance and huge investments have been planned in each, here are some details"
      },
      {
        "type": "image",
        "src": "/blog-img/table_inv.jpg"
      },
      {
        "type": "paragraph",
        "html": "A Pi-Chart to summarize the investment strategy in the various sectors"
      },
      {
        "type": "paragraph",
        "html": "A walk through her political career must have already enlightened you as to why she was so appreciated and loved by the masses. A true leader with compassion and earnest behaviour is something all states and nations require and the demise of one such gem is indeed a matter of great sorrow. Few politicians in India have been able to blend populism with good governance the way Amma was able to and we hope her legacy will live forever."
      },
      {
        "type": "paragraph",
        "html": "-Written by Palak Harwani, Rituparna Mandal, Subham Rajgaria."
      }
    ]
  },
  {
    "slug": "money",
    "title": "Money: Hoax or Reality?",
    "subtitle": "What exactly is money?",
    "category": "Finance",
    "date": "December 17, 2016",
    "hero": "/blog-img/money.jpg",
    "excerpt": "When we think of how far the human civilization has progressed since the prehistoric era, the yardsticks that come up are rarely financial. However, it would not be wrong to say th",
    "blocks": [
      {
        "type": "paragraph",
        "html": "When we think of how far the human civilization has progressed since the prehistoric era, the yardsticks that come up are rarely financial. However, it would not be wrong to say that finance is in fact the foundation of human progress and financial events the essential backdrop behind all history.  One of the first events was the development of concept of money. Today, it is difficult to step out without carrying your wallet since money is used everywhere. If it is the new Google Pixel you want to buy or the Master's degree you are planning to take abroad, it all requires money."
      },
      {
        "type": "paragraph",
        "html": "But what exactly is money? Is it a mountain of silver, as early Spanish explorers thought? Or is it simply plain paper notes? How did we come to live in a world where most money is invisible, little numbers on the computer screen?"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "CASHLESS TO DEVELOPING THE CONCEPT OF MONEY"
      },
      {
        "type": "paragraph",
        "html": "Five hundred years ago, the most sophisticated society of South America, the Inca empire was cashless. The Incas appreciated the aesthetic properties of rare metals.There was no trading class and the accumulation of wealth by an individual through commerce was prohibited. The economy of the Inca empire flourished due to their innovative tax system: instead of paying taxes, every Incan was required to provide labor to the state. The economy of the Inca empire depended strongly on innovative central planning and economic labour."
      },
      {
        "type": "paragraph",
        "html": "In the year 1502, a Spanish explorer, Francisco Pizarro decided to cross the Atlantic to seek his fortunes. The travellers had to encounter harsh conditions on their way: difficult terrain, scarce food and the indigenous people hostile. Three years after they had set sail, a victory over Athahuallpa, one of the two feuding sons of the recently deceased Incan emperor Huayana Capac got the Spanish closer to what they wanted. Athahuallpa was publicly executed and the Inca empire torn apart. The perseverance of the Spaniards was rewarded, when they discovered the “The Money Mountain” and the unsymmetrical Cerro Rico which literally translates to the rich hill- collectively, the Spanish were able to take home 13,420 pounds of 22 carat gold and 26,000 pounds of pure silver.Pizarro’s conquest it seemed, had made the the Spanish crown unimaginably rich. Due to an inflow of a large amount of wealth, the Spanish piece of eight became the world's first global currency."
      },
      {
        "type": "paragraph",
        "html": "The Spanish “piece of eight” , minted from silver, became the world’s first global currency."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "WHAT IS MONEY?"
      },
      {
        "type": "paragraph",
        "html": "Thus,the mighty Inca empire was brought down by explorers, who were travelling around the world looking for rare metals, which was in those days the unit of transaction in the European region. The Incas were unable to comprehend the reason as to why the the rare metals were so important to the Spaniards. For Pizzaro and his men, silver was much more that just a shiny decorative metal. It could be made into money: a unit of account,a store of value-portable value.Conventionally, it can be said that money is a medium of exchange, which removes the inefficiencies of the barter system. It allows economic transactions to take place over longs periods of time and geographical distances. Optimally, money has to be affordable, durable, reliable and portable. Because they fulfilled most of these criteria, gold and silver were regarded as the ideal monetary raw material."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "PAPER MONEY: HOW?"
      },
      {
        "type": "paragraph",
        "html": "Paper bills were first used by the Chinese, who started carrying folding money during the Tang Dynasty (A.D. 618-907) — mostly in the form of privately issued bills of credit or exchange notes — and used it for more than 500 years before the practice began to catch on in Europe in the 17th century. While it took another century or two for paper money to spread to the rest of the world, China was already going through a fairly advanced financial crisis: the production of paper notes had grown until their value plummeted, prompting inflation to soar. As a result, China eliminated paper money entirely in 1455 and wouldn't adopt it again for several hundred years."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "THE UNDERLYING PRINCIPLE OF TRUST?"
      },
      {
        "type": "paragraph",
        "html": "Historically, most currencies were based on physical commodities such as gold or silver, \n                        Economic value and rare metals were considered synonymous. However, as the Spanish learnt, money is not metal; it is the trust inscribed and it doesn’t matter where it is inscribed - on silver, on clay or on paper.  \n                        Modern day paper currencies are also based on trust. A simple example of the same is the Indian ten rupee note which reads , “I promise to pay the bearer the sum of ten rupees”. Bank notes are simply pieces of paper, with no real economic worth and are used solely as means of payment, in other words, fiat currencies. They are promises to pay and work as an effective currency because people believe in them."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "WHY CAN’T WE JUST PRINT MORE MONEY?"
      },
      {
        "type": "paragraph",
        "html": "The influx of silver and gold could not secure the British crown for the Spanish and there was soon a decline in the Spanish economy. The reason? The Spanish had dug up so much silver to sponsor their conquests, that the metal itself lost some of its value. It was a simple economics principle that the Spaniards had failed to grasp : the value of the metal was not absolute. Money is only worth what people are ready to pay for it. Breaking it down,the goods that actually carry economic value hadn’t changed in quantity but the amount of money, that is the token used to exchange this value had increased in number and hence its value decreased. An increase in supply  merely enriches the government that monopolizes the production of money, and does not make the society richer. Other things remaining constant, increasing the money supply(liquidity) in the market will simply make prices higher."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "DIGITAL MONEY"
      },
      {
        "type": "paragraph",
        "html": "The fast paced world no longer depends on fat wallets for its transactions and hence has shifted to a more digitalised approach that enables larger volumes of transactions to go through in the blink of an eye. A more digitalised approach isn’t just more efficient but also safer and easier to track which helps governments keep illegal activity under control. Since the advent of digital money, the world has been exposed to multiple avenues for the facilitation of the same which includes paypal, bitcoins etc."
      },
      {
        "type": "paragraph",
        "html": "Bitcoin is decentralized digital money, introduced in 2009. It offers lower transaction fees than traditional online payment mechanisms. There are no physical Bitcoins, only an online ledger where all the transactions are recorded."
      },
      {
        "type": "paragraph",
        "html": "It is interesting to note that since March 2014, all virtual currencies, including Bitcoin, are taxed as property rather than currency."
      },
      {
        "type": "image",
        "src": "/blog-img/market.jpg"
      },
      {
        "type": "paragraph",
        "html": "Money doesn’t make the world go round but it does make staggering quantities of people, goods and services go around the world. The concept of money is perhaps the most fascinating and carefully drafted one by civilisation as it continues to evolve while being subjected to constant improvements."
      },
      {
        "type": "paragraph",
        "html": "Now, that you’ve understood the way money came into being you probably want to understand its full implications and the power it carries. Well sit tight as the next article in this series will take you into the powerful world of borrowing and lending where fortunes have been made and nations withered all at the hands of money."
      },
      {
        "type": "paragraph",
        "html": "-Written by"
      },
      {
        "type": "paragraph",
        "html": "Shubhra Agrawal"
      }
    ]
  },
  {
    "slug": "nuclear_industry",
    "title": "Nuclear’s Meltdown",
    "subtitle": "",
    "category": "Energy",
    "date": "November 29, 2019",
    "hero": "/blog-img/nuclear_2.jpg",
    "excerpt": "On 11th March of 2011, an earthquake with a magnitude of 9.1 on the Richter scale struck Japan unleashing 30-feet-high Tsunami waves which killed more than 15,500 people. It led to",
    "blocks": [
      {
        "type": "paragraph",
        "html": "On 11th March of 2011, an earthquake with a magnitude of 9.1 on the Richter scale struck Japan unleashing 30-feet-high Tsunami waves which killed more than 15,500 people. It led to one of the world’s worst Nuclear accident at the Fukushima Daiichi Nuclear Power Plant. A meltdown occurred in the reactors of the Fukushima power plant which displaced more than 140,000 people and contaminated the Fukushima prefecture. Total economic damage has been estimated to be north of the $100 Billion mark and there were 32 deaths directly attributable to the accident. The accident also started the decline of the world’s Nuclear power industry."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "THE AFTERMATH"
      },
      {
        "type": "paragraph",
        "html": "The nuclear power industry, in the aftermath of the accident, remains gripped in popular paranoia and doubt over the safety of this energy source due to its potential to kill millions if not handled properly. It also generates waste which is extremely toxic, radioactive and carcinogenic which has the ability to turn productive farmlands into wastelands for centuries. Fossil fuel and environmental lobbies have pushed towards stricter Nuclear energy policies. This has coincided with erosion of favourable public perception towards Nuclear power and eroding economic viability of nuclear energy."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Japan"
      },
      {
        "type": "paragraph",
        "html": "Japan was one of the biggest proponents of nuclear energy and aimed to increase the share of nuclear power in total power production mix to about 40%. Self-sufficiency and reducing dependency on external sources of fossil fuels were the key motivators behind Japan’s pre-Fukushima nuclear industry."
      },
      {
        "type": "paragraph",
        "html": "Source: U.S. Energy Information Agency (available on Wikimedia Commons)"
      },
      {
        "type": "paragraph",
        "html": "Japan gradually increased its production from Nuclear sources as per its nuclear energy policy in years prior to the disaster. However, in the disaster’s aftermath, Japan shut down all its nuclear reactors with only 9 of the 39 operable reactors being currently operational. Japan hopes to only meet about 20% of its electricity needs through Nuclear power by 2030, which is half the original target of meeting 40% of electricity demand through nuclear energy. All existing nuclear power expansion plans were shelved by the Japanese government in the aftermath of Fukushima Nuclear Power accident with the swing in public perception away from Nuclear Power."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Europe"
      },
      {
        "type": "paragraph",
        "html": "Switzerland, which meets a third of its energy needs through nuclear power, also plans to phase out after a referendum in which 58% of voters voted against nuclear power. France, which earns about 3 Billion euros from energy exports, plans to reduce nuclear energy share from 75% to about 50% by 2030. Germany has planned a complete phaseout of nuclear power by 2030 and has already reduced the share of nuclear power in its power mix from about 22% a decade ago to about 11.5% currently. This comes in the backdrop of Paris agreement which places a significant onus on the countries to limit their carbon emissions and keep temperatures within 2 degree Celsius of pre-industrial revolution levels. This requires a significant reduction in carbon emissions and consequently investment in low carbon emission sources.&nbsp;"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "China"
      },
      {
        "type": "paragraph",
        "html": "In a gloomy atmosphere for nuclear power across the world, China remains one of the few remaining places for expansion of nuclear power. China, with its gargantuan population and rapidly increasing living standards, is already the world’s largest consumer of electricity and might triple its energy consumption if the per capita consumption of energy matches American levels. Almost two-thirds of all reactors under construction are situated in China. However, the share of nuclear power in the total power market of China remains minuscule and stands at 3.9% of all power produced in 2017."
      },
      {
        "type": "heading",
        "level": 4,
        "text": "A typical Nuclear Power Station"
      },
      {
        "type": "paragraph",
        "html": "Columbia Power Station is a commercial nuclear energy facility with a capacity to produce 1107 MWh of electricity. It is located in the state of Washington, USA, and has been continuously producing power since 1984. It is slated to continue producing power till&nbsp; 2043. Columbia Power Station supplied power at a capacity factor of 95% in 2014 and was the cheapest source of electricity in the region until&nbsp; 2014. The construction cost of Columbia was $6.39 billion dollars which translates to about $7.32 billion dollars when adjusted for inflation. The cost installation per watt was $5.32 per watt, which is higher when compared to contemporary rooftop photovoltaic systems that have lower lifespans. Columbia Power Station has been a model of efficiency and stabilizes the constantly fluctuating power production of the region which varies to a great degree with natural elements(Hydropower, Solar Power, Wind Power). The above-mentioned values are typical for a nuclear power plant. Nuclear power plants require huge sunk costs when compared to other means of production of electricity but are far more reliable and offer a degree of stability to the power production mix. They also have extremely long lifespans and extremely low operating costs which makes them competitive compared to other sources of power, but only in the long run with a near-full load at all times. Levelized cost of electricity (LCOE) which measures the price at which electricity must be sold to recoup operational and capital costs stands at $95/MWh for nuclear power. LCOE for solar power, onshore wind power, and conventional coal power are $125, $95 and $74 respectively in the United States. However, cheaper photovoltaic solar power systems have emerged in various parts of the world."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Greener and more dependable"
      },
      {
        "type": "paragraph",
        "html": "Nuclear power in its current form has one of the lowest carbon emissions per unit of electricity generated while also being dependable with a capacity factor being consistently more than 90%. The capacity factor of renewable sources barely manages to cross the 50% mark. Photovoltaic systems, currently the most popular method of generating solar power, rarely cross the 30% mark for the capacity factor."
      },
      {
        "type": "heading",
        "level": 4,
        "text": "Tonnes of CO2 generated per GWh of energy produced"
      },
      {
        "type": "paragraph",
        "html": "Source: world-nuclear.org"
      },
      {
        "type": "heading",
        "level": 4,
        "text": "Monthly Capacity Factors for Select Fuels and Technologies (January 2011-October 2013)"
      },
      {
        "type": "paragraph",
        "html": "Source: U.S. Energy Information Agency (available on Wikipedia)"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Nuclear Waste and vulnerability to Terrorist attacks"
      },
      {
        "type": "paragraph",
        "html": "Most of the hysteria surrounding nuclear energy stems from the massive contamination potential of nuclear waste and lack of permanent disposal facilities for it. Safe permanent disposal of spent nuclear fuel continues to be a thorn in the nuclear policy. There is no permanent storage/disposal facility for high-level nuclear waste and much of the nuclear waste remains stored on-site with small leaks and accidents being regularly reported. However, the fear of a dirty bomb detonation remains real with ISIS managing to get hold of radioactive material when it captured Mosul in 2014. A dirty bomb has the potential to contaminate huge areas of land for decades and make them practically worthless and inaccessible."
      },
      {
        "type": "paragraph",
        "html": "Reprocessing through fast breeder reactor which reduces the volume of nuclear waste drastically is possessed by only a few countries - Russia, China, India, France &amp; UK. Nuclear Plants around the world are vulnerable to military-style attacks. Any attack that manages to disengage the cooling system has the potential to cause a full meltdown and contamination on a scale which dwarfs Chernobyl and Fukushima. According to reports by the United States 9/11 commission, nuclear power plants were potential targets considered originally for the September 11 attacks."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "The financial health of firms in the Nuclear sector"
      },
      {
        "type": "paragraph",
        "html": "Since the Fukushima disaster, the financial health of nuclear engineering companies has taken a noticeable southward dip. Areva, the French state-controlled reactor manufacturer, lost 770 million euros in 2017 and has lost money to the tune of billions of dollars every year since the Fukushima crisis. German engineering giant Siemens quit the nuclear industry in 2011 while American nuclear reactor maker Westinghouse and supplier of beleaguered Jaitapur Nuclear Power Plant reactors filed for bankruptcy protection. GE, Hitachi contributes less than 1% of all the revenues of the GE group and has been termed as a “drag” on GE’s power business by analysts."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Renewable blow to Nuclear Industry"
      },
      {
        "type": "paragraph",
        "html": "While the nuclear industry is still seen with skepticism in the public eye, another industry is rapidly replacing the nuclear industry. Prices of solar power have crashed to 4 cents per unit while the production prices for the brand new Kudankulam nuclear power plant are 6 cents per unit. Narendra Modi led Indian government recently cut its targeted nuclear power generation for 2030 from about 63,000 MWh to about 22,000 MWh. It plans to do this using 19 reactors with the original ambitious plan of building 57 reactors being scrapped. In addition to solar power, wind power’s prices have also dropped considerably, now being even cheaper than thermal and nuclear power. This comes in the backdrop of ambitious plans of the Indian government to expand wind power to 60,000 MWh and expansion of solar power to 100,000 MWh. Solar power enjoys one of the most favourable public perception with various tax credits and government support for projects (both commercial and small scale) across the world. Nuclear power across the globe costs about $5 per watt of installed capacity as initial investment while Solar Power has recently been touching $3 levels, although with a significantly shorter lifespan. Nuclear power is economically disadvantaged since nearly all costs are sunk costs and it needs to operate at full capacity for a long period of time to be economically viable."
      },
      {
        "type": "paragraph",
        "html": "Coal on the other hand has low sunk costs ($0.5 per watt of installed capacity). Nuclear Power is suitable in low interest rate environments while power sources with low upfront and higher marginal costs are suitable for high interest rate environments found in the upcoming economies. This is due to higher opportunity cost in a high interest rate environment for a power source with high initial investment. This fundamental disadvantage historically prevented rapid expansion of Nuclear power when compared to Coal or other fossil fuel fired power plants."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "A Slow Death"
      },
      {
        "type": "paragraph",
        "html": "Source: World Nuclear Association"
      },
      {
        "type": "paragraph",
        "html": "A worldwide trend of phasing out of Nuclear power was accentuated after the Fukushima disaster. Solar and other renewable sources of power threaten nuclear energy towards obsoletion in terms of producing energy commercially. The share of nuclear power generation in the total global mix has already fallen from 17.5 percent in 1996 to 10.3 percent last year, and is slated to fall further, challenged by renewables. The biggest problem is that nuclear power is becoming uneconomical as the costs of alternative energy sources fall, at least in some parts of the world such as in Europe and the United States. China has grand nuclear plans, but some of the nuclear projects there are falling behind schedule. It looks like the Nuclear industry is heading towards a slow meltdown."
      },
      {
        "type": "paragraph",
        "html": "Deepankar Sachdeva\nEconomics"
      }
    ]
  },
  {
    "slug": "oil",
    "title": "Oil: Lifeline Of The Middle East",
    "subtitle": "",
    "category": "Energy",
    "date": "November 04, 2017",
    "hero": "/blog-img/oil.jpg",
    "excerpt": "Nigeria has a term limit for its presidents – two four-year terms. Obasanjo, who took over as the President in 1999, investigated human rights abuses by the military, releasing pol",
    "blocks": [
      {
        "type": "paragraph",
        "html": "Nigeria has a term limit for its presidents – two four-year terms. Obasanjo, who took over as the President in 1999, investigated human rights abuses by the military, releasing political prisoners and even making a real attempt at rooting out corruption. All this happened when the price of oil was 25$ per barrel. When oil reached a price of 60$ per barrel though, rumours of him trying to amend the constitution to serve a third term began to swirl, amid others involving him in nefarious $1million bribes. Is this mere happenstance or is political freedom tied to the global price of oil?"
      },
      {
        "type": "paragraph",
        "html": "One might expect an abundance of marketable, commercially viable resources to be a blessing for any nation’s future growth. But, this is not always the case. A bountiful supply of natural resources, especially oil, can also prove to be detrimental to a country’s economic and political freedom, especially if its political circumstances are far from propitious to organic growth. Oil does not feature very often in an ordinary citizen’s train of thought, except when it comes to transportation costs of course, which are almost entirely dependent on oil. But, the effects of the price of oil stretch across a vast number of fronts, with volatility in prices possibly affecting the socio-political realm."
      },
      {
        "type": "paragraph",
        "html": "In this article, we show you how the price and abundance of oil might have a strong correlation with the sustainability of political and economic freedoms in countries, especially the oil-rich dictatorships."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How oil wealth impedes democracy?"
      },
      {
        "type": "paragraph",
        "html": "According to Michael L. Ross, Professor of Political Science at UCLA, oil wealth can impede democracy by four different mechanisms:"
      },
      {
        "type": "paragraph",
        "html": "1. &nbsp;&nbsp; The taxation effect:"
      },
      {
        "type": "paragraph",
        "html": "After nationalization of oil companies, oil-rich states no longer have to tax private oil companies for revenue. Instead, they are free to earn more by producing more oil whenever they please. As the revenue rises, governments can reduce taxes on the citizens, making governance easier and the ruling government more politically popular. What this leads to though, is the government becoming overly dependent on oil revenue and neglecting other streams of income. A study on thirty-one hydrocarbon-rich countries showed that on average, although the oil companies make of 19 percent of the economy, they are the source for 54 percent of the state’s budget."
      },
      {
        "type": "paragraph",
        "html": "2. &nbsp;&nbsp; The spending effect:"
      },
      {
        "type": "paragraph",
        "html": "With government revenues on the rise, the Government would tend to indulge in greater patronage spending, by increasing government subsidies. Nationalism, being easier on a full stomach, helps the country buy opposition loyalties. In 2006, Iranian President Ahmadinejad promised to build 300,000 housing units and maintained energy subsidies amounting to 10% of the country’s GDP. These grants can be economically wasteful, not to mention environmentally disastrous."
      },
      {
        "type": "paragraph",
        "html": "3. &nbsp;&nbsp; The repression effect:"
      },
      {
        "type": "paragraph",
        "html": "An overabundance of oil revenues allows governments to spend excessively on internal security and intelligence forces, which can then be used to strike down upon democratic movements. The newfound wealth can also be used to prevent independent social groups from forming, thus curbing free thought."
      },
      {
        "type": "paragraph",
        "html": "4. &nbsp;&nbsp; Modernization effect:"
      },
      {
        "type": "paragraph",
        "html": "A massive influx of oil wealth can diminish the immediate social pressures for occupational specialization, urbanization and the securing of higher levels of education, which are trends that one would normally associate with the broad development of the economy."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "The inverse relationship"
      },
      {
        "type": "paragraph",
        "html": "The relationship between the price of oil and freedom in non-democratic regimes was well characterized by three-time Pulitzer Prize winner Thomas L. Friedman as the “First Law of Petropolitics”."
      },
      {
        "type": "paragraph",
        "html": "&nbsp;&nbsp;&nbsp; “The price of oil and the pace of freedom always move in opposite\ndirections in oil-rich non-democratic states”"
      },
      {
        "type": "paragraph",
        "html": "The higher the price of crude oil, the more free speech, free press, free and fair elections are eroded. Conversely, the lower the price of oil, the more are these countries forced to start indulging in dialogue about gravitating toward a political system and a society that is more transparent. There is more focus on uplifting legal and educational structures that will provide a suitable environment conducive to maximizing their citizens’ abilities. Subsequently, the media is given a fair share of freedom to ensure monitoring and criticism from an outside source."
      },
      {
        "type": "paragraph",
        "html": "Estimated chance of survival of a dictatorship"
      },
      {
        "type": "paragraph",
        "html": "A marked difference: $20 vs $60"
      },
      {
        "type": "paragraph",
        "html": "A shining example of how the entire dynamic in an authoritarian state changes with fluctuating oil prices can be seen by comparing the situation in the Soviet Union under its leader Mikhail Gorbachev and Russia under Putin, when the prices of oil were $20 and $60 respectively."
      },
      {
        "type": "paragraph",
        "html": "A surge in the budget deficit caused by a sharp fall of 58% in oil prices in 1985 was a clear indication that the economy that was once at par with The United States, was in dire need of restructuring. Consequently, in 1987, Gorbachev introduced two reforms : glasnost and perestroika. Glasnost gave the citizens a greater freedom of speech and opened the Government to criticism. Perestroika referred to the restructuring of the economy, by introducing policies allowing the ownership of private property, along with enabling foreigners to invest in the form of joint ventures with Soviet ministries. Contrast this with Putin’s Russia when oil was at $60 a barrel, where he used his oil windfall gain to nationalize Gazprom, a massive oil company. Media outlets and several other previously independent institutions were also brought in under the government’s jurisdiction."
      },
      {
        "type": "image",
        "src": "/blog-img/graph11.jpg"
      },
      {
        "type": "image",
        "src": "/blog-img/graph4.jpg"
      },
      {
        "type": "paragraph",
        "html": "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; A plot depicting how the estimated media freedom falls with increase in discovery of\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; new oil reserves in non-democratic regimes such as Russia and Venezuela"
      },
      {
        "type": "paragraph",
        "html": "A worrisome feature of oil wealth is that it skews how development is perceived within the country. When the citizens are poor and the wealth is concentrated in a few hands, they begin to question why the oil wealth isn’t trickling down to them, rather than questioning the appalling existing developmental structures such as education, innovation, rule of law and entrepreneurship."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "The Dutch Disease"
      },
      {
        "type": "paragraph",
        "html": "In what way can an abundant supply of natural resources prove to be more of a stumbling block to organic growth, contrary to what one might expect?"
      },
      {
        "type": "paragraph",
        "html": "The Dutch disease or “resource curse” refers to the period where large gas reserves had been discovered in Netherlands in 1959. Exports soared, but led to a rise in unemployment during the same period. This was later attributed to the increase in value of the Dutch currency, the guilder. Gas exports led to a rise in foreign reserves and therefore gave rise to an increase in demand for the guilder, making it stronger. This made the other parts of the economy, previously having the makings of a well-oiled machine, less competitive in international markets. An attempt by the Dutch Government to curb the rapid increment in the value of the guilder was made, by keeping the domestic interest rates low, but this further exacerbated its woes, by rushing foreign investment out of the country, with investors looking for a better return on their capital, crippling its future economic potential."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "The Middle Eastern Crisis"
      },
      {
        "type": "paragraph",
        "html": "The most troubling effects of the Dutch disease are found in the present-day Middle-East. This region holds more than half the world’s proven oil reserves. It also, not coincidentally, lags far behind the rest of the world in progress toward democracy, gender equality and economic reforms. The region’s maladies are often cited as being due to its Islamic traditions, or colonial heritage. In fact, oil-wealth is at the root of most of the Middle East’s social and political “diseases” and present challenges for the region’s democratic reformers. It is not a sheer coincidence that more than half the world’s oil reserves lie in non-democratic states. Rather, democratization and the presence of oil-reserves share a causal relationship. It is due to the presence of the large, untapped sources of immense wealth that these nations have managed to shield themselves from the sweeping wave of democratization."
      },
      {
        "type": "paragraph",
        "html": "It is therefore no surprise, that in January 2011, pro-democracy protests broke out across the entirety of the Middle East, widely known as the Arab Spring. Although protesters took to the streets in almost every Arab country, they found it much easier to overthrow rulers in oil-poor countries, like Tunisia and Egypt, than incumbents in oil-rich states, like Libya and Saudi Arabia."
      },
      {
        "type": "image",
        "src": "/blog-img/graph2.png"
      },
      {
        "type": "paragraph",
        "html": "We see that oil producing countries tend to have a lower democratic score when the oil prices are low."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Bahrain : Dust turned into gold"
      },
      {
        "type": "paragraph",
        "html": "When a country doesn’t just have to dig up another oil well for money, it begins to think about diversifying the economy and encouraging private enterprises. Such is the case with Bahrain. Upon realizing that the country had a limited source of oil wealth, Bahrain embraced economic liberalization, diversifying its economy into banking, retail and tourism. The country has used its windfall gain from its oil wealth to invest in infrastructure development and other projects, along with education, health, water and roads. It has an impressive track record of being the most open economy in the Middle East, while enjoying a robust pace of growth. International events such as hosting the Grand Prix have caused major airlines such as Lufthansa to continue services in the country, contributing to bringing it into the limelight as a country that has truly embraced economic liberalization."
      },
      {
        "type": "paragraph",
        "html": "We can therefore come to a logical conclusion, that, commodity-rich countries would be far better off using their fortunes to diversify the economy, or better yet, investing in foundational pillars of any country’s growth, such as better education. This would ensure that not everything revolves around who controls the commodity. An environment conducive to growth would be created, with competition and innovation, leading to a production of real goods, for real markets."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Sources"
      },
      {
        "type": "list",
        "ordered": true,
        "items": [
          "Oil and the Duration of Dictatorships - Jesus Crespo Cuaresma",
          "Why Resource Poor Governments Allow Freer Media - Georgy Egorov, Sergei Guriev The Oil Curse:- How petroleum wealth shapes the development of nations by Michael L.Ross The First Law of Petropolitics – Thomas L. Friedman",
          "Why resource poor dictators allow freer Media: - Georgy Egorov, Sergei Guriev"
        ]
      },
      {
        "type": "paragraph",
        "html": "Akhil Andasu &nbsp;&nbsp;&nbsp;"
      },
      {
        "type": "paragraph",
        "html": "Shubhra Agrawal"
      }
    ]
  },
  {
    "slug": "private_jets",
    "title": "Private Jets: Airlines’ New Frontier",
    "subtitle": "",
    "category": "Strategy",
    "date": "June 02, 2020",
    "hero": "/blog-img/private-jets00.jpg",
    "excerpt": "Qatar Airways does not expect to operate a full network of flights that match its pre-pandemic levels “unless a miracle” happens. Warren Buffet has dumped almost $4 billion worth o",
    "blocks": [
      {
        "type": "paragraph",
        "html": "Qatar Airways does not expect to operate a full network of flights that match its pre-pandemic levels “unless a miracle” happens. Warren Buffet has dumped almost $4 billion worth of shares in America’s airlines (United, Southwest, American, and Delta). “I think there are certain industries, and unfortunately, I think that the airline industry, among others, that are really hurt by a forced shutdown by events that are far beyond our control,” Buffet said."
      },
      {
        "type": "paragraph",
        "html": "International travel demand has seen a catastrophic hit with travellers wary of flying to distant lands in a world gripped with the coronavirus pandemic. Narrow seats, unsanitary shared washrooms, and the general feeling of being packed in an aluminium tube at 40,000 feet breathing in the same air as about 250 other travellers seem to further scare travellers for their health."
      },
      {
        "type": "paragraph",
        "html": "All the signals show that commercial airlines need to completely revamp their operations in the post-pandemic era and are looking at a tough road to recovery."
      },
      {
        "type": "paragraph",
        "html": "Amidst that, CEOs of private charter operators are planning for an industry boom after the pandemic as wealthy travellers and corporates may rely on private aviation more than before. \"Our industry is going to come back very quickly,\" Silver Air CEO Jason Middleton told Business Insider. \"The private aviation sector services all industries and I strongly believe that companies are going to need to rely on private aviation now more than ever because it's [safer], health-wise.\""
      },
      {
        "type": "paragraph",
        "html": "From the Wednesday prior to Memorial Day, which is the last Monday in May, through Tuesday, the number of passengers who passed through TSA checkpoints hovered at just 12% of 2019 levels. Flights by charter operators achieved 59% of activity levels on a year-over-year basis. During the period there were 13,742 departures, down from 23,453 in 2019. For fractional operators like NetJets, activity for the holiday weekend was at 55% of 2019 levels.\n\nSource: Private Jet Card Comparison"
      },
      {
        "type": "paragraph",
        "html": "The industry reported an initial surge in demand at the start of the pandemic and stories emerged about the private charter brokers living their busiest phase. However,  when the travel restrictions reached their peak in March, the private aviation industry lined up to ask for a government bailout."
      },
      {
        "type": "paragraph",
        "html": "The big pitch on private aviation has long been efficiency and privacy. Travellers save a lot of time compared to using commercial airlines and get more work done without worrying about who’s glancing at your computer screen. Certainly, it is more enjoyable than waiting in TSA security lines. It’s also nice to be out of the airport five minutes after you land."
      },
      {
        "type": "paragraph",
        "html": "Yet private aviation hasn’t tasted much success in convincing the majority of their target group. Be it CXOs and corporates or HNI’s/UHNI’s, people who don’t even think twice before booking coach airfare draw a line when it comes to travelling privately."
      },
      {
        "type": "paragraph",
        "html": "In the era of shrunken corporate budgets and a growing embrace of videoconferences, how exactly do the ultimate symbols of luxury and affluence find their way to growth?"
      },
      {
        "type": "paragraph",
        "html": "There are two major reasonings behind the positive outlook of the industry:"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Health and Safety Concerns"
      },
      {
        "type": "paragraph",
        "html": "As air travel gradually returns in the post-COVID-19 era, commercial airlines face a critical choice: continue onboard social-distancing and sanitization norms by limiting cabin occupancy and increasing scheduled flights, or keep the number of trips in line with demand, which could lead to more crowded planes but will financially benefit cash-strapped carriers."
      },
      {
        "type": "paragraph",
        "html": "Even when carrier traffic is still down about 90% from typical levels, many of the flights that are operating are starting to fill up, complicating social distancing guidelines, and angering some passengers. Higher fares, fewer routes, preflight health checks, and less free food add to the misery of passengers. Health checks will slow down immigration processing. This could mean even more passengers waiting inside (or outside) the terminal. Studies suggest that the chances of exposure to Coronavirus are 30 times higher when travelling on commercial aircraft."
      },
      {
        "type": "paragraph",
        "html": "Thus, the executives of the private jet industry predict that the health and safety aspect will make more flyers excited about the prospect of paying the extra cost to fly private as opposed to first-class on commercial and they are preparing to lure them."
      },
      {
        "type": "paragraph",
        "html": "Silver Air, a Florida based airline has introduced a product called “COVID-19 cleared” which intensively sanitizes the interiors and every possible surface that the passenger (s) can come in contact with."
      },
      {
        "type": "paragraph",
        "html": "Charter Brokers have started issuing a list of additional options clients can buy if they want to feel even safer. It includes a complete restocking of the minibar onboard to having pilots and staff quarantined for 48 hours prior to their flight."
      },
      {
        "type": "paragraph",
        "html": "Intensive disinfection programmes, product options to further reduce contact with sources of infections and even sealing of planes prior to travel are expected to provide further relief to travellers concerned for their health and encourage them to take the leap over conventional commercial air travel."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Cost Factor"
      },
      {
        "type": "paragraph",
        "html": "With the health and safety factors bringing in a new avenue of marketing for the private jets, the major roadblock for the switch is the high cost of chartering an entire aircraft. The high costs turned away even those with the means to do so, reports Business Insider."
      },
      {
        "type": "paragraph",
        "html": "The industry is working on new measures and business models to make chartering a jet not just cheaper but less complicated too. The new age of online services and brokers have made it easier for new customers to choose the best options according to their flying needs and get maximum cost-benefit out of their travel."
      },
      {
        "type": "paragraph",
        "html": "Lowering the Entry Barrier:"
      },
      {
        "type": "paragraph",
        "html": "A number of jet card providers have been aggressively trying to broaden the market. Airshare, Jet Linx Aviation, Jets.com, OneFlight International, Priester Aviation, and Prive Jets all introduced programs for their fixed-rate guaranteed availability memberships, reducing entry levels by half or more. JetSuite is offering member rates for on-demand flights on an as-available basis."
      },
      {
        "type": "paragraph",
        "html": "Two of the biggest players are cutting cost-of-entry as well. Sentient Jet is lowering hourly rates by 7.5% like many, but also reducing your deposit by a similar amount. Its 25-hour light jet program is now $137,000 instead of the $147,275 that included Federal Excise Tax (FET)."
      },
      {
        "type": "paragraph",
        "html": "NetJets, the largest operator in the world, which doesn’t disclose rates publicly, restructured its entire program, discounting memberships even more. Twenty-five hours on its fleet of Embraer Phenom 300 long-range light jets is now 11% less, down to $168,000, according to one source."
      },
      {
        "type": "paragraph",
        "html": "Bailout Packages and Tax Benefits:"
      },
      {
        "type": "paragraph",
        "html": "Another factor in reducing the charter rates is the dropping cost of filling up the gas tanks. According to IATA’s Jet Fuel Price Monitor, as of April 3, North America prices were down 60.1% year-over-year and 38.3% compared to a month ago, although week-over-week they inched up by 1.4%. The recently passed CARES Act waives segment fees and the 4.3 cents per gallon portion of the fuel tax."
      },
      {
        "type": "paragraph",
        "html": "More significantly, the COVID-19 Coronavirus legislation waives the 7.5% FET through year’s end. That levy is applied to Part 135 flights, so both on-demand charter and jet card flying. It’s normally tacked onto domestic flights as well as U.S. trips that start or end within 200 miles of the southern and northern borders."
      },
      {
        "type": "paragraph",
        "html": "Private Jets are looking at two major customer streams to get onboard: Corporates and Wealthy Travellers. While the above two reasons are quite sufficient to lure wealthy travellers as long term customers, corporates may need more convincing about the benefits of the service."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Do corporates need private jets?"
      },
      {
        "type": "paragraph",
        "html": "While the world’s elite happily indulges in the luxury of private aircrafts, flying in corporate jets as a CEO is frowned upon. In 2008, the CEOs of Ford, GM, and Chrysler were hugely criticized by Congress for flying to Washington in private jets to ask taxpayers for $25 billion in bailouts. Post that, former General Electric CEO Jeff Immelt’s habit of flying with a second private jet tailing him—in case the one he flew in broke down—added to a perception of waste and inefficiency. According to a Barron report, evidence of private jet ownership or usage was found only at 64 S&amp;P 500 companies."
      },
      {
        "type": "paragraph",
        "html": "The headlines of prominent publication during Nov-Dec 2008. The CEOs of the big three automakers, GM, Ford and Chrysler, flew to Washington in private luxurious jets to make their case to the government that the auto industry is running out of cash and needs $25 billion in taxpayer money to avoid bankruptcy. The backlash of the event was so huge that a lot of big corporates around the United States started dumping their corporate jets and the private jet industry took a massive hit making the crisis worse for them.\n\nSource: ABC News, The New York Times"
      },
      {
        "type": "paragraph",
        "html": "Luxury travel firm Blacklane reports that the biggest reason companies still prefer to book an executive jet charter instead of booking their team into the business class is for the possible money and time saved in the long term. The majority of usage falls on small companies, according to the NBAA, and many companies use jet-sharing services, such as NetJets."
      },
      {
        "type": "paragraph",
        "html": "CXOs can save 3-5 hours every time they fly private. In the long term, this factor overtakes the added cost of acquiring a private jet as the productivity of CXOs, who are paid millions, is increased and benefits the firm. Source: Princejets.com"
      },
      {
        "type": "paragraph",
        "html": "In a post-COVID-19 world, the outlook won’t be the same as the 2008 financial crisis. The new generation of business travellers can consider flying private even after a recession. Health and safety concerns have moved way up on priority lists. Coupled with the new style operations of the commercial airlines, this appears to be a good time to make a switch to private jets."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Less Luxury, More Economy:"
      },
      {
        "type": "paragraph",
        "html": "Private jets are changing according to the needs of the corporates now. The old school ways of flying private don’t work with the new generation of industry leaders. Long gone are the stories of CEOs flying with a reserve jet, just in case, the first one broke down. The sharing economy has now hit private jet travel, and CEOs are more interested in reaching their destination with ease, rather than whether the bathroom of the executive jet has gold taps."
      },
      {
        "type": "paragraph",
        "html": "Numerous private jet start-ups are now giving corporate travellers innovative solutions, with private jet membership clubs, fractional ownership, and business jet rental. They are also encouraging travellers to pay by cryptocurrency to make borderless transactions and use bespoke apps to save time when managing their flights and booking requests."
      },
      {
        "type": "paragraph",
        "html": "New aircrafts are also debuting nearly every year that will allow businesses and private individuals to fly more people further without having to stop, maximizing the benefit of the aircraft. Two aircraft, in particular, have eased out worries of intercontinental travel, the Bombardier Global Express 7500 and Gulfstream G700 can fly across numerous time zones without making any fuelling stops."
      },
      {
        "type": "paragraph",
        "html": "A Bombardier Global 7500(down) and Gulfstream G700(Up), the latest aircraft to be introduced by the leading manufacturers, offering the greatest ranges and capacity of any wide-cabin private jet."
      },
      {
        "type": "paragraph",
        "html": "Companies now worry less about the plane being covered in its corporate livery and are more interested in reliable service and cost savings, which is why they are now turning to private jet club memberships and rental charters for private transportation."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Making the leap:"
      },
      {
        "type": "paragraph",
        "html": "The industry’s best marketing is first-hand experience. New customers often book flights on a one-off basis. That happened in early March via relocation flights and an exodus to second homes. The customers start off by flying with a friend or acquaintance, move on to booking on-demand charters. In no time they start looking at Jet Cards and move on to fractional ownerships."
      },
      {
        "type": "paragraph",
        "html": "Sentient Jet is launching a new ad campaign under the slogan, “Be Ready” aimed to attract more first-timers."
      },
      {
        "type": "paragraph",
        "html": "The initial days of reopening have shown that the tides are shifting from coach to private. Sentient Jet is reporting an increase of  241% in quote requests from March lows. Charter broker Air Partner is witnessing a massive spike in interests as the publicly traded seller of jet cards and on-demand charter said in a press release that year-over-year inquiries were up by 210%."
      },
      {
        "type": "paragraph",
        "html": "All of the above leads many in private aviation to believe that their industry has finally got the chance to live up to its potential. Forbes reported that about 85% of the over 600 business aviation executives on the Corporate Jet Investor webinar said they are very or fairly optimistic about their company’s future, even though business for many is off by as much as 80%."
      },
      {
        "type": "paragraph",
        "html": "In addition to private jet charters and air taxis, many also think jet-sharing will finally move to centre stage. Three of the largest players, Wheels Up, XO, and Jet Linx Aviation, already offer the ability for fliers to pool together."
      },
      {
        "type": "paragraph",
        "html": "It’s unlikely that private aviation will ever fully evolve from its stereotype of ivory tower excess. However, at least for the next couple of years or so, the fear of contracting the virus, and in some cases, the fact that there is no good alternative, should make more people and companies consider private travel as the best choice, not a splurge. It will be up to the industry to maintain its level of operations and retain their new customers once everything starts returning to normal if it ever will."
      },
      {
        "type": "paragraph",
        "html": "Vikrant Gupta\nMathematics and Computing"
      }
    ]
  },
  {
    "slug": "savetaxes",
    "title": "How to save taxes legally",
    "subtitle": "",
    "category": "Finance",
    "date": "October 14, 2015",
    "hero": "/blog-img/savetaxes.jpg",
    "excerpt": "Taxes! Seem familiar but why would a KGPian gossiping at tikka or catching up on the new season of GOT be concerned about it, right? \nForward the timeline a bit and imagine some 20",
    "blocks": [
      {
        "type": "paragraph",
        "html": "Taxes! Seem familiar but why would a KGPian gossiping at tikka or catching up on the new season of GOT be concerned about it, right? \nForward the timeline a bit and imagine some 20% of your salary being deducted from your hard earned income. And yes, the percentage increasing with the moolah you rake in. Sad, isn’t it?"
      },
      {
        "type": "paragraph",
        "html": "Some financial knowledge about how to save your taxes wouldn’t hurt in the long run. Out of the various taxes you pay in your daily life, some like VAT, service tax or Octroi can’t be ignored in any way but there are certain exemptions available on your income tax and CGT (Capital Gains Tax) before the government eats into your income. So what are exemptions? They are amounts that are deducted from your income “virtually” that give you your “taxable income”."
      },
      {
        "type": "paragraph",
        "html": "The first step to understand the workings of Income Tax in India is to be aware of the taxation slabs released each financial year by the Indian Government. The taxation slabs for the financial year 2014-15 for General tax payers and Women, below 60 years of age are:"
      },
      {
        "type": "table",
        "rows": [
          [
            "Slab",
            "Income Slab (Rs.)",
            "Income Tax Rate"
          ],
          [
            "0",
            "0 to 2,50,000",
            "NIL"
          ],
          [
            "I",
            "2,50,001 to 5,00,000",
            "10%"
          ],
          [
            "II",
            "5,00,001 to 10,00,000",
            "20%"
          ],
          [
            "III",
            "10,00,001 and above",
            "30%"
          ]
        ]
      },
      {
        "type": "paragraph",
        "html": "Say for example, Mr. Mehra earns 14 lakhs p.a.( Slab III). The first 2.5 lakhs are tax free while on the rest of the amount, the tax is calculated as follows:-"
      },
      {
        "type": "paragraph",
        "html": "Income tax for income in Slab III \n= 10% of Slab I + 20% of Slab II + 30% of Slab III\n= 0.1*2,50,000 + 0.2*5,00,000 + 0.3*(14,00,000 – 10,00,000)\n= 2,45,000"
      },
      {
        "type": "paragraph",
        "html": "A whopping 17.5% of your salary goes to the government! \nAs you can see, a few exemptions here and there can be of great importance.\nSome exemptions that can be availed on your income tax are:"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Utilising Section 80C"
      },
      {
        "type": "paragraph",
        "html": "Sec 80C of the Income Tax Act is the section that deals with these tax breaks. It states that qualifying investments, up to a maximum of Rs. 1.50 Lakhs , are deductible from your income. This means that your taxable income gets reduced by this investment amount (up to Rs. 1.50 Lakhs), and you end up paying no tax on it at all! Some of the qualifying investments are:"
      },
      {
        "type": "paragraph",
        "html": "- Provident Fund\n    - Home Loan Principal\n    - Life Insurance Premiums\n    - Voluntary Provident Fund (VPF)\n    - Public Provident Fund (PPF)\n    - Equity Linked Savings Scheme (ELSS)"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Section 80G"
      },
      {
        "type": "paragraph",
        "html": "Donations to specified funds and charitable institutions are counted under exemptions under this section."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Tax on Bonus"
      },
      {
        "type": "paragraph",
        "html": "If you anticipate tax rates to be reduced or slabs to be modified in the subsequent year, see if you could push the bonus payment to the subsequent year and request your employer for the same so as to reduce your tax on the bonus."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Some simple salary restructuring"
      },
      {
        "type": "paragraph",
        "html": "- Opt for food coupons instead of lunch allowances, as they are exempt from tax up to Rs. 50 per meal\n    - Include medical allowance, transport allowance, education allowance, uniform expenses (if any), and telephone expenses as part of salary. Produce bills of actual expenses incurred for these allowances to reduce tax\n    - Opt for the company car instead of using your own car, to reduce high prerequisite taxation."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Fixed deposit v/s Savings account"
      },
      {
        "type": "paragraph",
        "html": "Though interest incurred is higher in a FD account but investing in a savings account could be more profitable. No tax is deducted on interest and no tax is levied in savings account along with an  allowable deduction of ₹10,000"
      },
      {
        "type": "paragraph",
        "html": "So for Mr.Mehra earning ₹14,00,00 per year , the calculations(after exemptions) would proceed as:"
      },
      {
        "type": "table",
        "rows": [
          [
            "Different Heads",
            "Amount"
          ],
          [
            "A) Income",
            "14,00,000"
          ],
          [
            "B) 80C deduction",
            "1,50,000"
          ],
          [
            "C) Home loan interest",
            "1,50,000"
          ],
          [
            "D) Medical insurance premium",
            "15,000"
          ],
          [
            "E) Total exemption(B+C+D)",
            "3,15,000"
          ],
          [
            "F) Any other exemptions (Education loan, donations, saving banks interest upto 10k)",
            "15,000"
          ],
          [
            "G) Taxable Income[A-(E+F)]",
            "10,70,000"
          ],
          [
            "Tax calculation",
            "0.1 x 2,50,000 + 0.2 x 5,00,000 + 0.3 x (G-10,00,000)"
          ],
          [
            "Income Tax",
            "1,46,000"
          ],
          [
            "Income tax(without exemptions)",
            "2,45,000"
          ]
        ]
      },
      {
        "type": "paragraph",
        "html": "A major saving of ₹99,000!!"
      },
      {
        "type": "paragraph",
        "html": "People in the lower income groups do not need to invest or delve into a lot to seek the options available. The majorly affected is the upper income class which may want to invest more to save its taxes. Harnessing the power of equities is highly recommended by some experts while a FD account could be the calling for someone’s short term financial goals."
      },
      {
        "type": "paragraph",
        "html": "Those of you interested in trading in the stock market would be happy to know that dividends earned from domestic companies are tax free too."
      },
      {
        "type": "paragraph",
        "html": "A knowledge of these exemptions and the nitty gritties of investments could craft a major alteration in your lifetime savings!"
      }
    ]
  },
  {
    "slug": "subprime_lending",
    "title": "Subprime Auto Lending",
    "subtitle": "Will we hit the Rock Bottom?",
    "category": "Finance",
    "date": "August 25, 2016",
    "hero": "/blog-img/subprime.jpeg",
    "excerpt": "The alarm bells are ringing again and the ghost of the past looks set to pay a visit. As the world was getting rid of the venomous remnants of the subprime mortgage crisis of 2008,",
    "blocks": [
      {
        "type": "paragraph",
        "html": "The alarm bells are ringing again and the ghost of the past looks set to pay a visit. As the world was getting rid of the venomous remnants of the subprime mortgage crisis of 2008, another bubble was slowly taking shape behind the curtains – subprime auto lending. The world of borrowing and lending has forever been fascinating and the driving force for free capital that promotes trade and commerce but when the ethics of this particular world are violated then the results are devastating. Let us walk you through the dangers that the world of borrowing is posing to the economy."
      },
      {
        "type": "paragraph",
        "html": "In order to understand why we’re making a big fuss about the whole borrowing scenario in the auto industry you need to understand the answer to two very important questions."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "What are subprime loans?"
      },
      {
        "type": "paragraph",
        "html": "The distinguishing factor between a prime rate loan and subprime loan is a borrower’s credit rating. A prime rate loan is offered to an individual with financial stability and a very low chance of default on the other hand a subprime loan is offered to everybody and anybody who applies for it. The catch however is that the rate of interest is a lot higher than the prime rate and the borrower gets caught in debt. In most cases the borrower ends up paying double or triple of the actual value of the commodity."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Who offers these subprime loans?"
      },
      {
        "type": "paragraph",
        "html": "All financial institutions are free to offer loans at subprime rates but most subprime loans come from small establishments that target individuals with low credit ratings. The predatory nature of these establishments thrives on its borrowers need for capital and charges them unreasonably high rates. The fact that they know their borrowers are likely to default is an added advantage to them because they can then repossess the sold commodity and continue the vicious cycle of selling and repossessing."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Similarities between 2008 and the Current Crisis"
      },
      {
        "type": "paragraph",
        "html": "A few months back, the news websites read that over 17 million new vehicles were sold in the year 2015, which happened to be the highest ever in the history of the United States. While a lot of experts said that it indicated the comeback of the US economy, they were clearly missing a major cause: credit expansion, which was the case with the 2008 crisis as well."
      },
      {
        "type": "paragraph",
        "html": "Source:OICA"
      },
      {
        "type": "paragraph",
        "html": "Subprime car loans are worse than housing loans in a sense. Cars are a necessity for most American adults, rather than a luxury. Since the public transit system is a pain in most towns in the US, a lot of Americans see a direct link between owning a car and earning bread for a living. People are thus desperate to for an auto loan, since cars cost lesser. Unlike housing loans where the money was big, lower income borrowers are trapped into thinking that cars are affordable; and this is exactly what lenders take advantage of – their expertise in psychological manipulation helps them land a deal for the investors, who are hungry too. Similar to the mortgage crisis, no one wants to put an end to this subprime auto lending."
      },
      {
        "type": "paragraph",
        "html": "To sell more vehicles, dealers haven’t left any advertising method untouched; similar to the horrendous “liar loans” and “no-money down” loans of the 2008 crisis, a lot of incentivized loans have been designed to lure in customers. To boost business, most dealerships have witnessed a 14% rise in spending on sales incentives over the last year. The fact that people are falling prey to these rat-traps is evident when we look at some stats – auto loans have seen an increase of $80 billion since 2009 and about 20% of these loans today, go to individuals with credit scores below 620."
      },
      {
        "type": "image",
        "src": "/blog-img/vicious_cycle.png"
      },
      {
        "type": "image",
        "src": "/blog-img/graph.png"
      },
      {
        "type": "paragraph",
        "html": "The prices of both used and new cars have shot up wildly (25% for used cars and 15% for new cars, since 2009) which, is the case with bubbles. This is majorly due to the reason that auto loans are deceptive; the lenders make it seem like small monthly payments over long periods of time but borrowers end up paying 150% of the original value of the car, on an average. In a particularly shocking case, a woman from Chicago was tricked into buying a $3000 dollar car, and ended up paying $13000 for the same. The interest rates in these loans are kept ridiculously high to compensate for the risk. And all this bears an uncanny resemblance with the housing crisis; in early 2007, the median size of a family house was 2,272 sq ft."
      },
      {
        "type": "paragraph",
        "html": "The auto bubble has yet to burst, but its negative effects are already starting to gradually appear. The non-performing loans in the sector have risen from 1% in 2010 to 2.6% in 2014. The defaulters list is on the rise, as it was during the later periods of 2007, and 17% of the borrowers are already facing repossession fees. At this rate, we are definitely looking at auto prices crashing soon enough just like we saw house prices fall in the mortgage crisis era. The crashing prices will lead to lesser recovery of the money lost from defaulting."
      },
      {
        "type": "paragraph",
        "html": "Information from some other sources indicates that the bubble has already started to burst. The growth in borrowing is dropping every month, and may slowly come to a standstill. Auto sales are at a low and the inventory to sales ratio is at its peak since August 2008."
      },
      {
        "type": "paragraph",
        "html": "The sector may be nose-diving into a dark age of losses. According to a study by DBRS Inc., 18% of auto-loan principal dollars securitized by subprime lenders in 2015 aren’t likely to be repaid. The US may be at the edge of a dangerous cliff protected only by the fact that the dollar value of the auto market is small. Things are way past the point of return at this moment."
      },
      {
        "type": "image",
        "src": "/blog-img/how_diff.png"
      },
      {
        "type": "paragraph",
        "html": "In a recent study Equifax compared two groups of randomly selected borrowers with deep subprime credit scores (those below 550): members of one group took out a subprime car loan in 2010 while members of the other group didn’t. The first group – the car loan borrowers – actually saw their credit score rise 52 points, an improvement that was 62.5% better than that of the group that didn’t take out the car loan."
      },
      {
        "type": "paragraph",
        "html": "The greatest worry for the world isn’t subprime lending but the lack of discipline and ethics that the workforce behind this operation possess. The increasing competitive nature of the market has forced people into resorting to any plausible methods to generate revenue which further pushes them to consider riskier options that pay better. The question is – will the world economy be able to sustain the weight of our ever increasing greed that has already managed to crush our very spine of morals ?"
      },
      {
        "type": "paragraph",
        "html": "-Written by"
      },
      {
        "type": "paragraph",
        "html": "Harsh Agarwal, Hitendra Pratap, Siddhant Laddha"
      }
    ]
  },
  {
    "slug": "VALUATIONS 101  DCF Decoded",
    "title": "VALUATIONS 101 : DCF Decoded",
    "subtitle": "",
    "category": "Finance",
    "date": "June 6, 2024",
    "hero": "/blog-img/valuation00.jpg",
    "excerpt": "But how can companies that are not yet profitable be valued so high? How are they valued and on what merits ? These are the questions we will find answers to as we progress in this",
    "blocks": [
      {
        "type": "image",
        "src": "/blog-img/valuation01.png"
      },
      {
        "type": "paragraph",
        "html": "But how can companies that are not yet profitable be valued so high? How are they valued and on what merits ? These are the questions we will find answers to as we progress in this blog."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "WHAT IS VALUATION?"
      },
      {
        "type": "paragraph",
        "html": "“Do you know the value of time?” , “You won’t understand the value of time now!”  The number of times we've heard this from our parents is hilarious. What do people mean by saying value ? Yeah, the cost of utility something provides."
      },
      {
        "type": "paragraph",
        "html": "Valuation is the analytical process of determining the current (or projected) worth of an asset or a company. The market capitalization of a company is a typical illustration of market valuation. This multiplies a company's share price by the total number of outstanding shares."
      },
      {
        "type": "paragraph",
        "html": "When a company decides to buy or merge with another company, for example, the acquisition of Uber Eats by Zomato, the valuation of Uber eats is needed for the transaction to be satisfactory for both sides. Valuation of a startup is crucial to its further funding rounds, as the cost of equity will be more for highly valued companies. Swiggy's valuation was raised to $10.7 billion after a $700-million fundraise in Jan 2022. When a company decides to go public, valuation is crucial  to determine its stock price, for example HDFC Life IPO price band being set at ₹275 to ₹290 per share."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Bermuda Triangle of Valuation"
      },
      {
        "type": "image",
        "src": "/blog-img/valuation02.png"
      },
      {
        "type": "paragraph",
        "html": "Bias refers to the preconceptions that find their way into our valuations and make the calculations and numbers go wrong. These preconceptions can range from thoughts about the company’s future to favoritism for the CEO. It is very necessary to avoid such bias."
      },
      {
        "type": "paragraph",
        "html": "Complexity that often gets in the way of simplicity is inherent in human nature. It is important that we keep in mind to keep things simple during valuations without overcomplicating."
      },
      {
        "type": "paragraph",
        "html": "Uncertainty is something that is not really in our control. The assumptions we make about the macroeconomic factors or the quantitative measures that we decide to use in our valuation are after all estimates and there is always a standard error associated with estimates. Our motive must always be to minimize this error."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Types of Valuation"
      },
      {
        "type": "paragraph",
        "html": "Valuation can be broadly classified into two types:-"
      },
      {
        "type": "paragraph",
        "html": "1. Intrinsic Valuation: It is the estimated worth of an asset following the objective analysis of its fundamentals and internal data – without reliance on external factors. It doesn't account for anything related to other companies, thus the name “intrinsic”. The most common mode of intrinsic valuation is DCF Analysis that we shall be learning a great deal about, ahead in this blog."
      },
      {
        "type": "paragraph",
        "html": "2. Relative Valuation: It compares a firm’s value to that of its competitors. One of the most popular relative valuation multiples is the price-to-earnings (P/E) ratio. It is calculated by dividing stock price by earnings per share (EPS), and is expressed as a company's share price as a multiple of its earnings. A company with a high P/E ratio is trading at a higher price per dollar of earnings than its peers and is considered overvalued. Likewise, a company with a low P/E ratio is trading at a lower price per dollar of EPS and is considered undervalued. This framework can be carried out with any multiple of price to gauge relative market value. Therefore, if the average P/E for an industry is 10x and a particular company in that industry is trading at 5x earnings, it is relatively undervalued to its peers."
      },
      {
        "type": "image",
        "src": "/blog-img/valuation03.png"
      },
      {
        "type": "paragraph",
        "html": "There are many factors to the valuation of a business; assets, liabilities, revenue, patterns of cash returned to shareholders, changes in the company’s debt-to-equity ratio, economic conditions in the company’s industry etc."
      },
      {
        "type": "paragraph",
        "html": "Amazon has great revenue but poor profitability because they keep investing in growth and innovation, yet they are still a valued and publicly traded stock because of their growth."
      },
      {
        "type": "paragraph",
        "html": "Many startups which are valued high are still unprofitable initially, they are valued on the basis of their assets and revenue."
      },
      {
        "type": "paragraph",
        "html": "Asset-based valuation: One of the simplest methods to value a business with no profits is to look at its assets. This means adding up the value of all the tangible and intangible assets of the business like property, equipment, inventory, patents, trademarks etc. Then, we subtract the value of all the liabilities, such as debt, taxes, and accounts payable. So the worth of a company based once it sells its assets and pays off the liabilities is called net asset value or book value of the business. This method works well for businesses that have a lot of assets relative to their revenue, such as manufacturing, real estate, or mining companies."
      },
      {
        "type": "paragraph",
        "html": "Revenue-based valuation: Another method to value a business with no profits is to look at its revenue. This means multiplying the annual or projected revenue of the business by a certain multiple, depending on the industry and growth rate. For example, a software company might have a revenue multiple of 3.3x, while a retail store might have a revenue multiple of 2.1x. This method works well for businesses that have a high revenue growth potential, such as startups, e-commerce, or technology companies."
      },
      {
        "type": "paragraph",
        "html": "There are many valuation methods used in varying scenarios as per the requirement of the firm or purpose of valuation. In this blog we will focus on the Discounted Cash Flow method of valuation. It is an intrinsic method of valuation as it takes in account the cash flow data of the company only. Before we jump into DCF , it is important to understand the Time Value of Money, the underlying concept of DCF."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Time Value of Money"
      },
      {
        "type": "image",
        "src": "/blog-img/valuation04.png"
      },
      {
        "type": "paragraph",
        "html": "It is because the value of money changes with time, mainly due to inflation, opportunity cost  and preference of the masses. Time value of money is a core financial concept that states that the value of money now is more than its future. Essentially, a sum of money’s value depends on how long you must wait to use it. The sooner you can use it, the more valuable it is."
      },
      {
        "type": "paragraph",
        "html": "When time is the only differentiating factor, the money you receive sooner will always be more valuable. Yet, sometimes, there are other factors at play. For instance, what’s more valuable: $1,000 today or $2,000 one year from now?"
      },
      {
        "type": "paragraph",
        "html": "TVM calculations “translate” all future cash to its present value. This way, you can directly compare its values and make financially informed decisions."
      },
      {
        "type": "paragraph",
        "html": "Let us understand how to make these calculations."
      },
      {
        "type": "paragraph",
        "html": "First let us grasp the importance of a timeline in TVM calculations"
      },
      {
        "type": "image",
        "src": "/blog-img/valuation05.png"
      },
      {
        "type": "paragraph",
        "html": "A series of cash flows can be graphically represented using a cash flow timeline. A timeline depicts the timing and amount of the cash flows.<!--\n    \n<h3-->Jargon time!"
      },
      {
        "type": "paragraph",
        "html": "Future value (FV): Future value is the value of an investment or asset on a specific date in the future. To put it another way, the future value is the amount of money a given investment will be worth after a certain period, assuming a specific rate of return (interest rate)."
      },
      {
        "type": "paragraph",
        "html": "Present value (PV): Present value (PV) is the current value of a future sum of money or stream of cash flows given a specified rate of return. Present value takes the future value and applies a discount or interest rate that could be earned if invested."
      },
      {
        "type": "paragraph",
        "html": "Discount rate (i): It is the interest rate used for determining the present value of cash flows using future cash flows."
      },
      {
        "type": "paragraph",
        "html": "Number of periods (n): It can be either be yearly, monthly or quarterly"
      },
      {
        "type": "image",
        "src": "/blog-img/valuation06.png"
      },
      {
        "type": "paragraph",
        "html": "Now that we have understood TVM, we are ready to delve into DCF."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Discounted Cash Flow:"
      },
      {
        "type": "image",
        "src": "/blog-img/valuation07.png"
      },
      {
        "type": "paragraph",
        "html": "DCF is a method of valuation, according to which a company's value is the sum of future cash flows discounted back to its current value."
      },
      {
        "type": "paragraph",
        "html": "The first step is to project out future cash flows (FCF) for 5 to 10 years by making assumptions on the company’s growth and EBIT margins. Next, you calculate the terminal value and then discount your projected FCF and terminal value using your WACC to present value and sum them together."
      },
      {
        "type": "paragraph",
        "html": "We will look into each step in detail!"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "STEP 1: PROJECTION OF FREE CASH FLOWS"
      },
      {
        "type": "paragraph",
        "html": "Depending on whether we are performing valuation of the entire business and all capital providers or just the equity investors, the selection of the type of free cash flow  changes."
      },
      {
        "type": "paragraph",
        "html": "If we are valuing just the equity, we’ll be estimating the free cash flows to equity (FCFE) in future years, and discounting back at the cost of equity, i.e., the rate of return that equity investors can make on other investments in the public market, of equivalent risk."
      },
      {
        "type": "paragraph",
        "html": "If we are valuing all operating assets in a business, we will estimate free flows of the entire firm (FCFF), and discount these cash flows back to today at a weighted average of the costs of equity and debt, with the weights reflecting the proportions of each funding type."
      },
      {
        "type": "image",
        "src": "/blog-img/valuation08.png"
      },
      {
        "type": "paragraph",
        "html": "We will assume we are performing DCF valuation for the firm and thus taking FCFF as the projected cash flows. The formula for FCFF is follows:"
      },
      {
        "type": "image",
        "src": "/blog-img/valuation09.png"
      },
      {
        "type": "paragraph",
        "html": "Capital Expenditures (CapEx): Cash that we spend on Plant, Property, and Equipment (PP&amp;E). For example Apple spends $100 million on a new office building, that's $100 million of Capital Expenditures. CapEx is NOT found in your income statement because they are usually really large one-time expenses and the income statement tries to capture expenses that occur regularly. Instead, the costs of CapEx are depreciated over time (see below)."
      },
      {
        "type": "paragraph",
        "html": "Depreciation &amp; Amortisation (D&amp;A): The monetary value of a tangible (can be touched eg: machinery) asset decreases over time due to use, wear and tear or obsolescence. This decrease is measured as depreciation."
      },
      {
        "type": "paragraph",
        "html": "The depreciation equivalent of intangible assets(cannot be touched eg:brand image) is amortization."
      },
      {
        "type": "paragraph",
        "html": "In the CapEx example, if Apple bought a new building for $100 million and that building had a \"useful life\" of 20 years, the annual D&amp;A would be $100 million / 20 = $5 million a year. D&amp;A is found in your income statement. D&amp;A allows you to fairly deduct CapEx spend over a period of time but it's not actual cash that you're spending (instead the actual cash was a one-time payment in CapEx)."
      },
      {
        "type": "paragraph",
        "html": "Net Working Capital (NWC): For a DCF, this is our current OPERATING assets (i.e. excludes cash, includes assets like inventory, accounts receivable, etc.) minus our current OPERATING liabilities (i.e. excludes debt, includes accounts payable, deferred revenue, etc.). NWC looks at the regular cash inflows and outflows from a company's day to day operations."
      },
      {
        "type": "image",
        "src": "/blog-img/valuation10.png"
      },
      {
        "type": "paragraph",
        "html": "EBIT = Earning Before Interest and taxes."
      },
      {
        "type": "paragraph",
        "html": "%growth = (Current year revenue - Prev year revenue) / Prev year revenue"
      },
      {
        "type": "paragraph",
        "html": "%margin = EBIT/Revenue"
      },
      {
        "type": "paragraph",
        "html": "In the above excel sheet, we have data till 2021. We assume the future cash flows extrapolating the previous ones. Assessing historic data and industry growth rates also helps in making assumptions."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "STEP 2: CALCULATION OF WACC"
      },
      {
        "type": "paragraph",
        "html": "WACC (Weighted Average Cost of Capital) is a popular method for calculating the required rate of return (RRR) since it expresses the return that investors and shareholders want to provide capital to the company in one figure. Investors expect more significant returns; a firm's WACC is likely higher if its stock is volatile or debt is riskier."
      },
      {
        "type": "paragraph",
        "html": "WACC is the discount rate that a company uses to estimate its net present value."
      },
      {
        "type": "image",
        "src": "/blog-img/valuation11.png"
      },
      {
        "type": "paragraph",
        "html": "E and D are the weights used and thus WACC is the weighted average of the cost of equity and debt which altogether is also called the cost of capital. We used the market value as weights not because the market is right but because that is what it would cost us to buy the company in the market today, even if we think the price is wrong."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Computation of Cost of Equity"
      },
      {
        "type": "image",
        "src": "/blog-img/valuation12.png"
      },
      {
        "type": "paragraph",
        "html": "Cost of equity is the return that a company requires for an investment or project, or the return that an individual requires for an equity investment. It can be calculated using the capital asset pricing model (CAPM) and is represented as a rate (percentage)."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Risk-Free rate"
      },
      {
        "type": "paragraph",
        "html": "The risk-free rate of return is the interest rate an investor can expect to earn on an investment that carries zero risk. In practice, the risk-free rate is commonly considered to be equal to the interest paid on a 10-year highly rated government Treasury note, generally the safest investment an investor can make."
      },
      {
        "type": "paragraph",
        "html": "But not all governments are equally default-free. Some of them are not AAA rated and thus have a country risk premium (CRP) that is defined as the extra interest rate the investors charge for default risk. This CRP is then incorporated into the CAPM for cost of equity calculation. This can be done in three ways."
      },
      {
        "type": "paragraph",
        "html": "The first approach assumes that every company in the foreign country is equally exposed to country risk. While this approach is commonly used, it makes no distinction between any two companies in the foreign country, even if one is a huge export-oriented firm and the other is a small local business. In such cases, CRP would be added to the mature market expected return so that CAPM would be:"
      },
      {
        "type": "image",
        "src": "/blog-img/valuation13.png"
      },
      {
        "type": "paragraph",
        "html": "​The second approach assumes that a company's exposure to country risk is similar to its exposure to other market risk. Thus,"
      },
      {
        "type": "image",
        "src": "/blog-img/valuation14.png"
      },
      {
        "type": "paragraph",
        "html": "The third approach considers country risk as a separate risk factor, multiplying CRP with a variable (generally denoted by lambda or λ). In general terms, a company that has significant exposure to a foreign country—by virtue of getting a large percentage of its revenues from that country or having a substantial share of its manufacturing located there—would have a higher λ value than a company that is less exposed to that country."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Beta"
      },
      {
        "type": "paragraph",
        "html": "The beta measures how variable the stock's price is in comparison to the market. Beta can also be thought of as a stock's sensitivity to market changes - a sensitive stock will be very volatile (have a high beta), whereas a more stable stock will not react as much to fluctuations in the market (have a low beta)."
      },
      {
        "type": "paragraph",
        "html": "Beta can be calculated either by regression or using a bottom up approach (also called a bottom up beta)."
      },
      {
        "type": "paragraph",
        "html": "Regression beta is calculated by running a regression between the company’s stock price and the stock price index over some historical period and the slope obtained is considered as the beta. It is considered to have the following problems:"
      },
      {
        "type": "paragraph",
        "html": "1. Since it is based on a regression, it usually has a high standard error associated with it."
      },
      {
        "type": "paragraph",
        "html": "2. It represents the firm’s business mix and leverage over the regression (historical) period rather than its current business mix and leverage."
      },
      {
        "type": "paragraph",
        "html": "Even when the regression looks very good, that is also a problem. For instance, in the following regression beta estimation for Nokia, the regression looks perfect with great R-squared value and low standard error. But in reality, the stock index used there is Helsinki Stock Exchange and Nokia contributed to 80% of the index at that time. This beta obtained thus is highly irrelevant."
      },
      {
        "type": "image",
        "src": "/blog-img/valuation15.png"
      },
      {
        "type": "paragraph",
        "html": "So a better method for calculating beta is the bottom up approach where we break the company’s business into various industries it caters to. For example, a company can be catering to both software as well as IT consulting fields. Then we obtain the average of the betas for both of these industries, and then calculate the unlevered beta as the weighted average of both of these averaged out betas with the weights being the percentages of revenue coming from each of these industries. Then, this unlevered beta is converted into levered beta by taking into account the marginal tax rate (t) and the debt to equity ratio (D|E ratio) of the company/firm. This levered beta is called bottom up beta."
      },
      {
        "type": "heading",
        "level": 4,
        "text": "Bottom up Beta = (Unlevered Beta) x [ 1+ (1-t)(D|E ratio) ]"
      },
      {
        "type": "paragraph",
        "html": "Bottom up betas are better than a regression beta for three reasons-"
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "They are more precise. The standard error in a bottom-up beta estimate is more precise because we are averaging across regression betas. The savings will approximate 1/ Square root of the number of firms in the sample. Thus, even if the firm is only one business and has not changed its debt to equity ratio over time, we will be better off using bottom up betas.",
          "If a firm has changed its business mix, we can reflect that more easily in a bottom-up beta because you set the weights on the different businesses. A regression beta reflects past business mix choices.",
          "If a firm has changed its debt to equity ratio, the bottom up beta can be easily adjusted to reflect those changes. A regression beta reflects past debt to equity choices."
        ]
      },
      {
        "type": "image",
        "src": "/blog-img/valuation16.png"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Computation of Cost of Debt"
      },
      {
        "type": "paragraph",
        "html": "The cost of debt is the total interest expense owed on a debt. Put simply, the cost of debt is the effective interest rate or the total amount of interest that a company or individual owes on any liabilities, such as bonds and loans. This expense can refer to either the before-tax or after-tax cost of debt. The degree of the cost of debt depends entirely on the borrower's creditworthiness, so higher costs mean the borrower is considered risky."
      },
      {
        "type": "heading",
        "level": 4,
        "text": "After Tax Cost of Debt = Risk free rate of return + Credit Spread"
      },
      {
        "type": "paragraph",
        "html": "A credit spread is a difference in yield between a U.S. Treasury bond and another debt security of the same maturity but different credit quality."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "STEP 3: CALCULATE TERMINAL VALUE"
      },
      {
        "type": "paragraph",
        "html": "Terminal value of a company is the value of its future free cash flows from the last projected year until the end of time."
      },
      {
        "type": "paragraph",
        "html": "It can calculated using two methods:"
      },
      {
        "type": "list",
        "ordered": false,
        "items": []
      },
      {
        "type": "heading",
        "level": 2,
        "text": "STEP 4: DISCOUNT BACK TO CURRENT PRICE"
      },
      {
        "type": "paragraph",
        "html": "Recall the concepts of TVM, here we use WACC to discount back to the current price. Adjust the formula accordingly."
      },
      {
        "type": "paragraph",
        "html": "FV= future FCFRate of interest= WACC."
      },
      {
        "type": "paragraph",
        "html": "Current valuation will be the sum of the present value of the cash flows and present value of terminal value."
      },
      {
        "type": "paragraph",
        "html": "DCF IS DONE!"
      },
      {
        "type": "paragraph",
        "html": "\"Valuation is like an onion; the more layers you peel, the more likely you are to shed a tear.\", this quote looks true for sure after going about the whole process!"
      },
      {
        "type": "paragraph",
        "html": "DCF cannot be used for all types of companies as there are companies which show negative cash flow(operating in loss). So an ideal company to judge via DCF should have been present for decades like Infosys, General Electric etc. It can also be used to assess the stock price of a company."
      },
      {
        "type": "paragraph",
        "html": "It is a very flexible tool where your assumption on growth rate matters, hence assumptions should be made carefully to get the most accurate predictions.\n    So how can we obtain an accurate DCF?"
      },
      {
        "type": "paragraph",
        "html": "Try to include various scenarios: Use different assumptions for different cases. For eg : Low growth case, normal/base case, optimistic case etc"
      },
      {
        "type": "image",
        "src": "/blog-img/valuation19.png"
      },
      {
        "type": "paragraph",
        "html": "Here is an excel sheet with the DCF evaluation of BMW.DCF Modeling (1).xlsx"
      },
      {
        "type": "paragraph",
        "html": "Let's now explore scenarios where various valuation methods, other than the Discounted Cash Flow (DCF) method, might be more appropriate used:"
      },
      {
        "type": "paragraph",
        "html": "1.Initial Public Offerings (IPOs):"
      },
      {
        "type": "paragraph",
        "html": "Comparable Transactions Analysis (CTA), this method involves analyzing the financial metrics of companies that have recently been involved in similar transactions and are often used by investment banks to determine an appropriate valuation. This is because there might be limited historical cash flows available for a new public company"
      },
      {
        "type": "paragraph",
        "html": "2.Startups and Early-Stage Companies:"
      },
      {
        "type": "paragraph",
        "html": "As the cash flows are uncertain, the Venture Capital Method is used for early stage startups.It involves estimating the exit valuation of the company based on assumptions about future financing rounds and exit scenarios."
      },
      {
        "type": "paragraph",
        "html": "3.Companies in Distress or Liquidation:"
      },
      {
        "type": "paragraph",
        "html": "Liquidation Valuation is relevant during this scenario .In this method, the company is valued based on the assumption that it will be liquidated. Assets are sold, and liabilities are paid off, with the remaining value considered as the company's worth."
      },
      {
        "type": "paragraph",
        "html": "4.High-Growth Industries:"
      },
      {
        "type": "paragraph",
        "html": "In industries with rapid growth and evolving market dynamics, scenario analysis might be more applicable.This involves assessing the value of a company under different scenarios and assigning probabilities to those scenarios. It helps capture the uncertainty and risk associated with future cash flows."
      },
      {
        "type": "paragraph",
        "html": "We have reached the end of the blog! Hope you have learnt something new."
      },
      {
        "type": "paragraph",
        "html": "Leaving you with a quote to ponder upon"
      },
      {
        "type": "paragraph",
        "html": "\"Valuation is not about finding the 'right' number, but about understanding and managing the risks that come with uncertainty.\" - Pablo Fernandez"
      }
    ]
  },
  {
    "slug": "world_bank",
    "title": "World Bank and Its Failure",
    "subtitle": "Have Global Governance InstitutionsFailedDeveloping Countries?",
    "category": "Economics",
    "date": "October 4, 2017",
    "hero": "/blog-img/bank.jpg",
    "excerpt": "With the world bank's main objective being cited as that of alleviating World Poverty,it seems safe to say beyond reasonable doubt that it has failed developing nations on vast num",
    "blocks": [
      {
        "type": "paragraph",
        "html": "With the world bank's main objective being cited as that of alleviating World Poverty,it seems safe to say beyond reasonable doubt that it has failed developing nations on vast number of fronts."
      },
      {
        "type": "paragraph",
        "html": "In 2007, the World Bank provided Tanzania the financial and technical means to urbanize\n\t\t\t\t\t\twater resource management. Raising a number close to a whopping $1.42 billion, the\n                        project can best be described as an abysmal failure, with the percentage of Tanzanians\n                        having access to drinking water decreasing in five years since the implementation of the\n                        project."
      },
      {
        "type": "paragraph",
        "html": "Developing nations tend to dream big and for some nations, like Tanzania, an East African\n                        country known for its vast wilderness area, the most ambitious dream possible is that of\n                        dispelling the image of being a “Third World nation” and emerging as a middle-income\n                        country. Despite its efforts, the 50 year old organization failed to fulfill the seemingly\n                        straightforward quest for water, which presently requires a four kilometer long trip. On the\n                        other end of the spectrum, we will also see successful programs of economic liberalisation\n                        that have helped countries such as Singapore and Hong Kong achieve exponential success.\n                        They have grown to become nations on par with developed nations while having been as\n                        poor as the countries that needed World Bank loans 30 years ago. In this article, after\n                        delving into a bit of relevant history, we will try to provide an insight on why despite having\n                        the resources, the World Bank has been unable to create the lasting impression of uplifting\n                        countries entrenched in poverty, the very vision with which it was forged."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How the World Bank came into existence"
      },
      {
        "type": "paragraph",
        "html": "At the end of the World War II, countries needed capital to fulfil their ambitions of rapid\n                       industrialization and development. This need for capital sparked the establishment of the\n                       World Bank, at Bretton Woods. Their first major employment of capital occurred during the\n                       Decolonization period of 1947-1968. A substantial chunk of the capital was used towards\n                       the development of income-producing infrastructure, such as seaports, highway systems,\n                       and power plants, which would help the borrower country repay the loan."
      },
      {
        "type": "paragraph",
        "html": "In 1968, Robert McNamara was appointed to the presidency. During the McNamara Period\n                      of 1968-1980, the World Bank’s focus shifted towards the service sector, with the intention\n                      of alleviating poverty. The service sector in these borrower countries lacked expertise and\n                      social capital. As a result, the implemented projects failed to make any notable impact. The\n                      wavering focus of the World Bank not only led to an exponential rise in third-world debt,\n                      but it was a rather costly affair that can best be described by the “Cart before the horse”\n                      fallacy. The capital investment should have been made at a time when the service sector\n                      was adequately equipped to produce maximum gain. The debt increased and these\n                      countries were forced to take further loans, accentuating a problem created by the World\n                      Bank itself."
      },
      {
        "type": "paragraph",
        "html": "In addition to this appalling mismanagement of funds, the World Bank faces criticism, and\nrightfully so, over four key issues: -\n             &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; i) Power distribution\n          \t &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ii) Structural Measures\n             &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; iii) Sovereign Immunity\n\t\t     &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; iv) Planning and Implementation\n\n                        <!--img src=\"img/piece_of_eight.jpg\"><br/><span style=\"font-size: 14px;\">The Spanish “piece of eight” , minted from silver, became the world’s first global currency.</span-->"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Power distribution"
      },
      {
        "type": "paragraph",
        "html": "There has been inequitable distribution of voting power ever since the inception of the World Bank. The World Bank system amounts to $1 = 1 vote. Therefore, richer countries often tend to decide how the developing nations carry out their developmental process, while they only contribute 14% to the world’s population."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Sovereign Immunity"
      },
      {
        "type": "paragraph",
        "html": "The World Bank faces has sovereign immunity from all member countries. This leads to moral injustice as it is not accountable to its members and does not have a binding obligation to work in their best interests."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Structural Measures"
      },
      {
        "type": "paragraph",
        "html": "The structural measures are arguably the main reasons for the astronomical rise in the\n                  levels of third-world debt. Delving into why these measures were so catastrophic-"
      },
      {
        "type": "list",
        "ordered": true,
        "items": [
          "Development of exports :\n\t\t\t\t\t\tThe development of exports was encouraged mainly to\n                           empower these borrower countries to procure the foreign currency needed to repay\n                           the debt. This led to them, to put it simply, reduce food crops for local population, to\n                           specialize in one or several export crops.",
          "The complete opening up of markets through elimination of customs barriers :\n\t\t\t\t\t\tThe opening up of markets matched untrained, less well equipped local producers\n                           against multinational conglomerates, hampering their livelihood.",
          "The massive privatization of public companies  : \n\t\t\t\t\t\tThe massive privatization of public\n                           companies involved selling them off for a song. As a result, the state lost control of\n                           strategic elements for development and essential services were entrusted to the\n                           private sector."
        ]
      },
      {
        "type": "table",
        "rows": [
          [
            "Country",
            "Principal Export          Product",
            "Percentage in Export      Revenue"
          ],
          [
            "Benin",
            "Cotton",
            "84"
          ],
          [
            "São Tomé         and Príncipe",
            "Cocoa",
            "78"
          ],
          [
            "Uganda",
            "Coffee",
            "56"
          ],
          [
            "Malawi",
            "Tobacco",
            "61"
          ]
        ]
      },
      {
        "type": "paragraph",
        "html": "Developing nations in Africa have their economics geared towards exporting one product primarily"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Planning and implementation"
      },
      {
        "type": "paragraph",
        "html": "The World Bank, just like they did in Nigeria, already has another loan in place in\n                      Tanzania, having forgotten all about the $1.42 billion laid to waste. Up to 1.9 million\n                      Tanzanian citizens apparently stand to benefit from new financing approved on 29th\n                      January 2017 by the World Bank towards the nation’s Water sector, including 700,000\n                      residents of the country’s largest city, Dar es Salaam. The World Bank has a very poor \n                      implementation record in terms of helping developing countries and has in fact been\n                      criticized of extending funds and support with the motive of simply extending its geopolitical\n                      presence in these regions. Most World Bank investments do not require evictions or\n                      damage people’s ability to earn a living - following the Bank’s promise of “doing no harm”.\n                      But the percentage of those that do has increased sharply in recent years."
      },
      {
        "type": "paragraph",
        "html": "In the case of Nigeria, a World Bank sanctioned project aimed at improving drainage\n                       systems and income producing infrastructure such as dams and power plants led to the\n                       eviction of over 9,000 residents of Lagos, without resettlement. The investigation reports\n                       have found that the bank’s lapses have hurt urban slum dwellers, hardscrabble farmers,\n                       impoverished fisherfolk and forest dwellers — leaving them to fight for their homes, their\n                       land and their ways of life, sometimes in the face of intimidation and violence. Despite this,\n                       the subsequent loan was sanctioned."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Hong Kong"
      },
      {
        "type": "paragraph",
        "html": "Hong Kong, which was considered to be a part of the economically barren Asia only received\na small amount of aid from America. They began a series of economic liberalizations in\n1965, covering a vast number of sectors, especially banking and financial services."
      },
      {
        "type": "paragraph",
        "html": "&nbsp;&nbsp;&nbsp;&nbsp; a.&nbsp;&nbsp;Lowering Barriers to International Trade :\n                      The Government came up with &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; innovative ideas such as setting “Free trade zones” that allowed for easier exports, &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; fuelling growth."
      },
      {
        "type": "paragraph",
        "html": "&nbsp;&nbsp;&nbsp;&nbsp; b.&nbsp;&nbsp;Reformed Tax Structure : \n                     Following a capitalist school of thought, a fixed tax slab of 20 percent was levied on income over $155,000, with the worker being taxed an average of only 2 percent."
      },
      {
        "type": "paragraph",
        "html": "GDP soon skyrocketed, with numbers like 9% growth common. According to current prices,\n                       Hong Kong is one of the most expensive real estate markets in the world, while being a\n                       major global financial hub. The rise has truly been phenomenal. All without the aid of the\n                       World Bank, by carefully thought out series of economic liberalizations."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Singapore"
      },
      {
        "type": "paragraph",
        "html": "After exhausting its quota of World Bank loans, Singapore followed the path that Hong Kong\n                     had paved for the rest of the world to follow. The country focussed on enhancing export\n                     numbers and boosting foreign investment in the country. The tax system was restructured,\n                     the average person was taxed close to zero while the rich were taxed thirty percent. The\n                     country’s policy of not differentiating between domestic and foreign firms played a crucial\n                     role in securing foreign investment.\n                     These economic reforms helped pave way for these countries on their upward trajectory."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Conclusion"
      },
      {
        "type": "paragraph",
        "html": "Since 1944, the World Bank has spent hundreds of billions and has outstanding debt due to\n                   the financing of non-performing assets by taking further loans, which could easily lead to a\n                   vicious, perpetual debt trap. Most beneficiaries of loans aren’t in a better position than\n                   before. In fact, many are worse off. Even though 1.42 billion was spent in Tanzania, little to\n                   no improvement was observed. The world organization has failed to improvise over time,\n                   replicating its past mistakes. It has provided loans without proper groundwork or without\n                   thought of the impact on the local communities. It is important to remember that rapid\n                   growth is possible only when there is economic freedom, such as there was in Hong Kong\n                   and Singapore. In order for World Bank initiatives to be effective, the country in focus must\n                   be given a bigger say in determining the execution, keeping in mind the viability and the\n                   possible gains."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Further Reading:"
      },
      {
        "type": "list",
        "ordered": true,
        "items": [
          "nigeria world bank panel turns its back forcibly evicted community (amity.org)",
          "the world bank and economic growth 50 years failure (heritage.org)",
          "unnayan.orgIFI Watch Bangladesh Vol 1.pdf (unnayan.org)"
        ]
      },
      {
        "type": "paragraph",
        "html": "Written by &nbsp; Akhil Andasu &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"
      },
      {
        "type": "paragraph",
        "html": "Edited by &nbsp;&nbsp;&nbsp; Shubhra Agrawal"
      }
    ]
  }
];
