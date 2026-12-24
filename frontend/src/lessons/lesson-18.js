import React from 'react';
import Title from '../components/title';
import MultiPlayer from '../components/multi-player';
import Sidebar from '../components/sidebar';
import PageButtons from '../components/page-buttons';
import LessonCSS from '../components/lesson-css';

const lesson16 = () => {
    const sidebarLinks = [
        { href: null, title: 'Lesson 18'},
        { href: '18#dialogue', title: 'Dialogue'},
        { href: '18#structural-analysis', title: 'Structural analysis'},
        { href: '18#i-you-and-the-other', title: 'I, you, and the other'},
        { href: '18#other-notes', title: 'Other notes'}
    ];

    const themeColors = ['#3674F7', '#729EFC'];

    const pagination = {
        next: {
            href: "/lesson/19",
            text: "Lesson 19"
        },
        prev: {
            href: '/lesson/17',
            text: 'Lesson 17'
        }
    };

    return (
        <>
            <LessonCSS main={themeColors[0]} accent={themeColors[1]}/>
            <div class='col-auto px-0'>
                <Sidebar links={sidebarLinks} background={themeColors[0]} />
            </div>
            <main class='col ps-md-2 pt-2'>
                <div class='container lesson-container' style={{ padding: '1em 2em 1em 2em' }}>
                    <div class="row">
                        {<PageButtons prev={pagination.prev} next={pagination.next} />}
                        <Title lesson='18' text='VTA Part 2' />

                        <h2 id='dialogue'>Dialogue</h2>
                        
                        <MultiPlayer 
                            srcs={['/assets/audio/Dialogue_17.mp3', '/assets/audio/Dialogue_17_Slow.mp3']}
                            titles={['Normal', 'Slow']}
                        />
 
                        <table className='dialogue-table'>
                            <tr>
                                <td>A: Nimaamaa, nimbiigiskaadendam.</td>
                                <td>A: Mom, I’m bored! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Aaniish waa-izhichigeyan, nindaanise? </td>
                                <td>B: What would you like to do, my daughter? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Mazinaakizonan niwii-kanawaabandaanan. Gidayaanan ina gete-mazinaakizonan? Maagizhaa gidinawemaaganinaanig mazinaakizowaad?  </td>
                                <td>A: I want to look at pictures. Do you have some old pictures? Maybe of our family (lit. “that our relatives are being photographed"? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Hoowa, onizhishin! Geget nindaa-minwendam ji-waabanda’inaan aanind mazinaakizonan. Nashke, mii wa’aw nimaamaa, gookomis. </td>
                                <td>B: Oh, great! I would really love to show you some pictures. Look, here’s my mom, your grandmother. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Hoowa, aapiji gii-oshkiniigikwewi imaa! Ozagininjiinaan iniw ikwezensan. Awenen a’aw ikwezens gichinikaang naabawid? </td>
                                <td>A: Oh wow, she was so young there (lit. "was such a young lady"! She’s shaking hands with that girl. Who is that girl (standing) on the right? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Mii iniw wiijikwen. Gaawiin nimikwendanziin owiinzowinini. Hmm. Niibowa dash dasing nindaana-gii-nakweshkawimaanaan. Aapiji dash ingii-oshkaya’aaw gii-nibonid.   </td>
                                <td>B: That is her friend. I don’t remember her name. Hmm. We met her many times though. But I was very young when she died. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Niminwenimimaan nookomis wiijikwen. Miikawaadiziwan! Baataniinong ina gigii-nakweshkawimiwaawaan, ginawaa gimisenh? </td>
                                <td>A: I like Grandma’s’ friend. She’s beautiful! Did you use to see her a lot, you and your (older) sister?</td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: A'aw na, nimaamaa wiijikwen, hmm, enh, nimikwenimaa ningii-mawadisaanaan ako, naaningodinong ningii-nibendawaanaan endaad. Ah, Barbara-ban! Barbara gii-izhinikaazo. </td>
                                <td>B: Her, my mom’s friend, hmm, yes, I remember her, we used to visit her, we spent the night at her place once in a while. Ah, Barbara! Her name was Barbara. </td>
                            </tr>
                        </table>
                        
                        <p>In today’s lesson we will add information about the conjugations for obviative forms. </p>

                        <p>The most common usage of obviative forms is when you are talking about two different people, neither of whom are involved in the conversation. So they are both “third persons.” As you should recall from previous lessons, the way Ojibwe deals with this situation is to make one person the regular “third person,” and the other the “fourth person” or obviative form. Usually, the regular third person is the one mentioned first, or who is more important or prominent in a given story or conversation. </p>

                        <p>The obviative person is usually marked with an <strong>-n</strong> or <strong>-an</strong> ending. This can even be applied to names, even English or foreign names. So if John is the third person and Fred is the fourth, and we want to say that John saw Fred, we’d say: </p>

                        <p><strong>Ogii-waabamaan Fred-an John.</strong></p> 

                        <p>This is the most basic, standard word order. You can change the word order for emphasis, so you could say 
                        <br/><strong>John Fred-an ogii-waabamaan</strong> 
                        <br/>if you want to emphasize that it was John doing the seeing, and not someone else, or: </p>

                        <p><strong>Fred-an John ogii-waabamaan.</strong>
                        <br/>if you wanted to emphasize that it was Fred who John saw, not someone else. However, all these word orders only differ in emphasis, not in their basic meaning. Unlike English, Ojibwe doesn’t use word order to indicate who is the doer. Instead, it uses the topicality hierarchy and the theme signs. We explained this for some verb forms in the previous lesson, and now we will continue with some more forms. </p>
          
                        <h2 id='structural-analysis'>Structural analysis</h2>

                        <p>In this section, we will try to break down these conjugations according to the “slot” theory we learned in the previous lesson. Once again, we caution that this stuff can be pretty hard to follow, and if you want to skip this section, your learning won’t suffer much for it. Honestly, this is much easier to follow after you have already memorized these conjugations using the flashcards, but it can still help you consolidate the patterns when you look at what kind of logic there is in them. </p>

                        <p>Let’s break down <strong>ogii-waabamaan</strong>. Note the beginning <strong>ogii-</strong>. We have the prefix <strong>o-</strong> in the 1a slot, indicating that the higher ranked person (in the hierarchy) is a third person. Then we have the past tense marker <strong>gii-</strong> right after that, before the main verb stem <strong>waabam</strong>. That’s where tense markers go, after the initial person prefix but before the verb. You’ve seen that in VAI verbs already. For simplicity, we’ll leave out the tense marker in the next few examples. </p>

                        <table className='verb-slots'>
                            <tr><td>o</td><td>waabam</td><td>aa</td><td></td><td>n</td><td></td><td>S/he sees the other. (3 → 3’)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>This is all fairly predictable from what you’ve already seen. Our two persons are 3 (wiin) and 3’ (godag). Based on the hierarchy, the higher ranking one is 3, so the 1a slot takes <strong>o-</strong>. The doer is the higher ranking person (3, not 3’), so we use the direct theme sign <strong>-aa</strong>. The higher ranked person (3) is not plural, so slot 1b is blank. Then, slot 2b takes the ending <strong>-n</strong> to indicate that the lower ranking person (3’) is obviative. So really 2b can be occupied either by a plural marker <strong>-g</strong> (which sometimes becomes  <strong>-oog</strong> for pronunciation purposes), or by an obviative marker <strong>-n</strong> (which can also turn into <strong>-oon</strong>). This isn’t so confusing when you remember that plural marking and obviative marking are mutually exclusive in this dialect of Ojibwe. Singular and plural are not distinguished for obviatives, so the lower ranked person is either singular, plural, or obviative. The 2b slot is the place for marking this - with nothing at all for singular, with <strong>-g</strong> for plural, and with <strong>-n</strong> for obviatives. </p>

                        <p>What about the reverse? “Fred saw John”, while Fred is still the obviative? It’s pretty predictable from what you already know. 
                        <strong>John Fred-an ogii-waabamigoon.</strong></p>

                        <p>Here, the only thing that had to change was the verb ending. Let’s break it down. </p>

                        <table className='verb-slots'>
                            <tr><td>o</td><td>waabam</td><td>ig</td><td></td><td>oon</td><td></td><td>S/he sees the other. (3 → 3’)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>
                        
                        <p>The higher ranking person is still 3, so 1a is <strong>o-</strong>. For the theme sign in 2a, now we are going in the direction opposite of the hierarchy. The lower ranking person Fred-an (3’) is acting on the higher ranking person John (3). So now we use the inverse theme sign <strong>-ig-</strong>. The higher ranking person (3) is not plural, so 1b stays blank. Since the lower ranking person is obviative, 2b has to be <strong>-n</strong>. But since <strong>*ign</strong> is not pronounceable, we add the <strong>-oo-</strong> to get <strong>-igoon</strong>. </p>

                        <p>If the higher ranking person is plural, we can fill slot 1b. </p>

                        <p>John and Mary saw Fred (obv). </p>

                        <p><strong>Ogii-waabamaawaan Fred-an John miinawaa Mary. </strong></p>

                        <table className='verb-slots'>
                            <tr><td>o</td><td>waabam</td><td>aa</td><td>waa</td><td>n</td><td></td><td>They (anim) see the other. (3p → 3’)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>And the reverse, without changing word order at all: </p>

                        <p>Fred (obv) saw John and Mary.</p>
                        
                        <p><strong>Ogii-waabamigowaan Fred-an John miinawaa Mary. </strong></p>

                        <table className='verb-slots'>
                            <tr><td>o</td><td>waabam</td><td>igo</td><td>waa</td><td>n</td><td></td><td>The other sees them (anim). (3’ → 3p)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <h2 id='i-you-and-the-other'>I, you, and the other</h2>

                        <p>We have now covered how to conjugate verbs involving two people, third person and obviative. And you’ve already seen combinations like 1 → 3, or 2 → 3. But what about when 1 or 2 are interacting with an obviative person? There are also verb forms for 1 → 3’ and 2 → 3’ in Ojibwe. The most common situation for such verb forms is when we are talking about someone’s relative or friend, a situation that also typically calls for animate possessive forms.For example: </p>

                        <p><strong>nimaamaa</strong> – My mother. 
                        <br/><strong>gimaamaa</strong> – Your mother. 
                        <br/><strong>omaamaayan</strong> – His or her mother. 
                        <br/><strong>Fred omaamaayan</strong> – Fred’s mother.</p> 

                        <p>Why is the third person possessive form <strong>omaamaayan</strong>? Why the special ending? <strong>-yan</strong> is a marker for an obviative (typically for a word that ends in a vowel, otherwise it could just be <strong>-an</strong>, although there are a variety of endings for marking obviative depending on exactly what letters are at the end of the word). If we are talking about Fred’s mother, well first that means we are talking about Fred, and therefore Fred is the third person; his mother is the fourth, so she is obviative. The usual way to say “Fred’s mother” is simply <strong>Fred omaamaayan</strong>. There is no equivalent of the “apostrophe s” ending in English – this expression with the third person’s name followed by the relative in obviative form makes it clear that it’s a possessive phrase. So if you want to talk about Fred’s mother, you need to use a verb form involving an obviative. </p>

                        <p><strong>Niwaabamaa Fred.</strong> – I see Fred. 
                        <br/><strong>Niwaabamimaan Fred omaamaayan</strong> – I see Fred’s mother. 
                        <br/><strong>Giwaabamimaanaan Fred omaamaayan</strong> – We (incl) see Fred’s mother. 
                        <br/><strong>Giwaabamimaawaan Fred omaamaayan</strong> – You (pl) see Fred’s mother. </p>

                        <p>To explain this with our slot theory (and feel free to skip this part), we have almost all the pieces we need for this, but there is one more. In cases like this, there is an additional suffix <strong>-im</strong> that goes right after the verb, before the theme sign <strong>-aa</strong>. Or you could think of it as one theme sign <strong>-imaa-</strong>. </p>

                        <table className='verb-slots'>
                            <tr><td>ni</td><td>waabam</td><td>imaa</td><td></td><td>n</td><td></td><td>I see the other. (1 → 3’)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>&nbsp;</p>

                        <table className='verb-slots'>
                            <tr><td>gi</td><td>waabam</td><td>imaa</td><td>naan</td><td>(n)</td><td></td><td>We (incl) see the other. (21 → 3’)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>In the second example, it’s a “we” form so we add <strong>-naan-</strong> in the 1b slot, to pluralize the higher ranked person (21). As for the 2b slot, since the lower-ranked person is obviative, generally the rules we have been teaching you would imply that there should be an <strong>-n</strong> in that spot. But since the ending <strong>-naan</strong> already ends in <strong>-n</strong>, and <strong>-naann</strong> is not pronounceable, it just gets dropped. </p>

                        <table className='verb-slots'>
                            <tr><td>gi</td><td>waabam</td><td>imaa</td><td>waa</td><td>n</td><td></td><td>You (pl) see the other. (2p → 3’)</td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>You may be wondering about the reverse. The other sees me (3’ → 1). Logic dictates that this should involve a verb form with the inverse theme sign <strong>-ig-</strong>. 
                        <br/>However, there actually is no special form for this. In such a case, you would most likely use the regular third person form 3 → 1, <strong>niwaabamig</strong>. Since you don’t need to distinguish between two different “third persons,” the obviative isn’t necessary. You might then argue that it isn’t necessary for (1 → 3’) either. Nonetheless, those forms do exist as shown above. </p>

                        <h2 id='other-notes'>Other notes</h2>

                        <p><strong>Aaniish waa-izhichigeyan</strong> – This is a very common expression meaning “What do you want to do?” It is a little confusing for English speakers since we usually teach that <strong>wegonen</strong> means “what” and <strong>aaniish</strong> means “how,” but this is how you ask the question in Ojibwe. You can think of it sort of as “how do you want to act,” but it is the normal expression for “what do you want to do?” <strong>Waa-izhichigeyan</strong> is a changed conjunct, because who, what, where, when, and why questions generally require that; the plain conjunct would be <strong>wii-izhichigeyan</strong>. </p>

                        <p>The basic question “what are you doing?” is <strong>aaniish ezhichigeyan?</strong> Here, the initial change (making the changed conjunct) applies to the first vowel of <strong>izhigieyan</strong>. But when we have a tense marker in there like <strong>wii-</strong>, that marker takes the initial change instead, become <strong>waa-</strong>, and <strong>izhichigeyan</strong> stays unchanged. Similarly, in many questions, <strong>gii-</strong> becomes <strong>gaa-</strong>, as in <strong>aaniish gaa-izhigieyan?</strong> What did you do? </p>

                        <p><strong>mazinaakizonan</strong> – pictures. Let’s break this down. The initial <strong>mazin-</strong> occurs in many words having to do with images, pictures. The medial <strong>-aakizo-</strong> has to do with a person being burned – the idea is that a picture is “burned” into the paper. So we have a verb <strong>mazinaakizo</strong> – s/he is pictured, is photographed. Then the final ending <strong>-n</strong> turns it into a noun, the picture itself. This is a common pattern too. Another example is <strong>naabishebizo</strong> – S/he wears an earring. <strong>Naabishebizon</strong> – an earring. In this case, we also have the <strong>-an</strong> ending because it’s plural – pictures. </p> 

                        <p><strong>gete-mazinaakizonan</strong> – old pictures. The initial <strong>gete-</strong> is a useful way to refer to old things. <strong>Gete-makizinan</strong> – old shoes. </p>

                        <p><strong>nindaa-minwendam ji-waabanda’inaan</strong> – I would be happy to show you... 
                        Here’s a useful way to combine verbs using <strong>ji-</strong>. In this context, <strong>ji-</strong> functions a lot like the word “to” in infinitive verbs, like “<i>to</i> play,” “<i>to</i> show.” Niminwendam – I’m happy, then we want to say “to show you” so we use <strong>ji-</strong> plus the verb for showing, as a plain conjunct. <strong>Waabanda’inaan</strong> – if/when/that I show you (sg). We haven’t learned B form VTA’s yet, so we are sneaking it in here, but we’ll get to it in a few more lessons. </p>

                        <p><strong>gidinawemaaganaanig</strong>
                        <br/>– This is a possessive form meaning “our (incl.) relatives.” Ojibwe doesn’t really have a common word for “family,” people usually say “relatives” instead as a possessive plural. This word comes from a VTA verb <strong>inawem</strong> – be related to him. To that we can add a noun ending <strong>-aagan</strong>, giving us <strong>inawemaagan</strong> – a relative. This is an animate noun, not a dependent one, so it can be said on its own, just meaning “a relative,” without specifying whose relative it is. This is unlike many kinship words that MUST have a possessor specified – like <strong>nimaamaa</strong>; there is no simple word for just “a mother.” But it CAN have a possessor specified. So to say “our (incl.) relatives, we add <strong>gi-</strong> at the beginning, because the second person is involved, and we can’t just say <strong>gi + inawemaagan</strong> because of two <strong>i</strong>’s in a row, so we insert the <strong>-d-</strong> to separate them, then we add the possessive suffix for “our” – <strong>naan</strong>. Since <strong>inawemaagan</strong> already ends in <strong>-n</strong>, the <strong>-n</strong> is not doubled, so really we are just adding <strong>-aan</strong>. And we then have
                        <br/><strong>gidinawemaaganaan</strong> – our (incl) relative (singular). To pluralize it into “our relatives,” we finally add an animate plural ending, <strong>-ig</strong>. 
                        <br/>These kinds of endings for possessive nouns are very similar to verb conjugations for VTA verbs, which you will spend a lot of time memorizing with flash cards, so don’t worry – they will seem very natural once you learn those verbs. </p>

                        <p>By the way, this construction of “our X” is very common in Ojibwe. The Ojibwe language itself is frequently referred to as <strong>Gidinwewininaan</strong> – Our language, from <strong>inwewin</strong> – language. </p>

                        <p><strong>gichinikaang</strong> – On the right side. <strong>Gichinik</strong> is the right hand (literally the “big hand”), and <strong>namanjinik</strong> is the left hand, and <strong>namanjinikaang</strong> is on the left side. The word <strong>namanj</strong> is an adverb meaning something like “I don’t know how, I wonder how,” so <strong>namanjinik</strong> kind of literally means the hand that doesn’t know how to do anything, LoL. At least, that is one possible interpretation. </p>

                        <p>Mii iniw wiijikwen. This means “that is her friend.” Mii a’aw (animate) or mii i’iw (for inaninimate) is a very common way to say “that is...” Usually you don’t actually use the verb for “to be,” which could be aawi, aawan, or ayaa depending on the context – you can look those up in the dictionary. But they aren’t used as much as in English. In the dialog, we use the demonstrative pronoun iniw because "her friend" is obviative (see below). </p>

                        <p><strong>Wiijikwen</strong>. Her (female) friend. This word for friend is a dependent noun, and its form is <strong>iijikwe</strong>. So my friend would be <strong>niijikwe</strong>, your friend, <strong>giijikwe</strong>, and then for his or her friend, we have this more complicated form <strong>wiijikwen</strong>. The <strong>-n</strong> at the end is because any kin (or possessed animate noun in general) of a third person becomes the fourth person, so it is automatically obviative. And at the beginning we would have the third person prefix <strong>o-</strong>, but since <strong>oii</strong> is not pronounceable, the <strong>o</strong> turns into <strong>w</strong>. You may have noticed, there is lots of alternation between <strong>o</strong> and <strong>w</strong> in this language. You may notice – your mouth is doing almost the exact same thing when making these two sounds; <strong>w</strong> is kind of a “quick o” that instantly transitions to another vowel. Incidentally, this word <strong>wiijikwe</strong> specifically means a female friend. It combines <strong>wiijii</strong> (his friend) with <strong>ikwe</strong> (woman). </p>

                        <p><strong>owiinzowinini</strong> – Her (obv) name. This is a possessive form for obviative possessors. Barbara is the (late) grandmother’s friend, and since the grandmother is the third person in this sentence, the friend is the fourth person, and the friend’s name is something possessed by that fourth person. So the normal third person possessive form for “her name” would be <strong>owiinzowin</strong>, but in this case we use an obviative form <strong>owiinzowinini</strong>. In general, a word with an extra <strong>-ni</strong> or <strong>-ini</strong> tacked on tends to indicate an obviative, or sometimes even the “fifth person” or “subobviative” (an obscure concept explained in Lesson 23). </p>

                        <p><strong>dash</strong> – This dialog has two examples of the word <strong>dash</strong> being used to indicate a contrast, similar to “But...” or “Although...” in English. When used this way, <strong>dash</strong> is usually the second word in the sentence. You have also seen another use of this word like <strong>Giin dash?</strong> What about you? </p>

                        <p><strong>baataniinong</strong> – This is derived from <strong>baataniino</strong>, which means "there is much of h/" or "there are many of them (animate). Here it has a locative ending <strong>-ong</strong>, but in this case the locative doesn't really refer to a place, but rather to times. It's a way of saying "there were many times that you saw her" in the sentence "Did you see her a lot?" or "Did you see her many times?" </p>

                        <p><strong>giinawaa gimisenh</strong> – "You and your sister." This is an interesting kind of construction in Ojibwe. <strong>Giinawaa</strong> is a second person plural pronoun – like "you all" in English, and to use it along with naming a person gives you something like "you and that person." Similarly, if you wanted to say "me and my brother" you could use the first person plural (inclusive) pronoun <strong>niinawind</strong> and say <strong>niinawind nimesenh</strong>.</p> 

                        <p><strong>Baataniinong ina gigii-nakweskawimiwaawaan, ginawaa gimisenh?</strong> Did you use to see her often? We translated this into English using words that sounded natural in English, although it's not a completely literal translation. We rendered the verb as "see" in English, because we often use that word in the sense of meeting up with someone socially. But the Ojibwe word <strong>waabam</strong> means more literally "to see" as in visual perception, so in Ojibwe we used the verb <strong>nakweshkaw</strong>, "to meet."  </p>

                        <p><strong>Ingii-oshkaya’aawi dash niibowa, gii-nibonid</strong>.  This sentence is a good example of using the plain conjunct to mean “when,” without using the word <strong>apii</strong>. I was very young when she (obv.) died. "When she died" (3rd person) would be gii-nibod, but since we are talking about Barbara as the mother's friend, Barbara is fourth person, and the obviative form is <strong>gii-nibonid</strong>.</p>

                        <p><strong>Endaad</strong> – at her place, at her home. This is kind of a participle, or changed conjunct form. You also have: 
                        <br/><strong>endaayaan</strong> – at my place. Literally it’s more like “where I live.” 
                        <br/><strong>endaayan</strong> – at your place. 
                        <br/><strong>endaanid</strong> – at his/her (obv.) place. </p>

                        <p>These words are changed conjunct verb forms, based on the VAI verb – <strong>daa</strong>, to live in a certain place. This verb is a bit irregular, in fact is doubly irregular in a certain way. First of all, there are some verbs, namely the verbs that start with relative roots, that are almost always used in the changed conjunct, and very rarely in the plain conjunct. We will discuss this in somewhat more detail in lesson 24.. Second, the verb <strong>daa</strong> has an irregular initial change. Instead of changing the vowel, it adds a prefix, resulting in words like <strong>endaad</strong>. If you want more details about these things, we recommend Rand Valentine’s Ojibwe grammar website (for many other things too), especially this page: 
                        <br/><a href='https://ojibwegrammar.langsci.wisc.edu/Grammar/InflMorphology/InitialChange.htm'>https://ojibwegrammar.langsci.wisc.edu/Grammar/InflMorphology/InitialChange.htm</a></p>

                        <p><b>Use of the obviative here </b>
                        <br/>Using the 4<sup>th</sup> person form vs. the 3<sup>rd</sup> person form is somewhat of a stylistic choice. In this dialog, it started with talking about grandmother (the mother's mother), but then the topic switches to the grandmother's friend Barbara. We continue using the obviative forms for Barbara throughout much of the dialog, but in the final paragraph, the focus of the conversation has definitely shifted to Barbara, so we start using regular 3<sup>rd</sup> person for her. The 3<sup>rd</sup>-person role can reset from sentence to sentence; Barbara is not necessarily "stuck" being the 4<sup>th</sup> person for the entire dialog. </p>

                        <p>There's an interesting thing that happens at the transition – the speaker says "her, my mother's friend" – <strong>A'aw, nimaamaa wiijiikwen</strong>. <strong>A'aw</strong> is third person (the obviative equivalent is <strong>iniw</strong>, which we aren't using here). The speaker refers to <strong>nimaamaa</strong> – my mother's (the mother is the 3<sup>rd</sup> person), and the person being "possessed" (her friend) is <strong>wiijiikwen</strong>. Whenever one person is possessed by another – as in "his doctor, her friend, her teacher" – the possessor is 3<sup>rd</sup> person and the possessee is 4<sup>th</sup> person. So Barbara as the friend <strong>wiijiikwen</strong>, is an obviative form, but since the sentence (and the whole conversation) is now about Barbara, we are already talking about Barbara in the 3<sup>rd</sup> person – so really we have referred to the same person both ways within the same sentence!  </p>

                        <p><strong>Barbara-ban</strong>. The ending <strong>-ban</strong> is used to respectfully refer to someone who has passed away, similar to “the late” in English but much more commonly used. Later on you will learn about preterite verb forms, which also use the ending <strong>-ban</strong> to refer to things happening in the past. </p>

                        <p>Since we are now talking about Barbara as the third person, we say <strong>Barbara-ban. Barbara gii-izhinikaazo</strong>. If we wanted to keep using the obviative, it would instead be <strong>Barbara-baniin. Barbara gii-izhinikaazowan.</strong> </p>

                        <p><strong>ningii-mawadisaanaan</strong> – We (excl) visited her. This verb <strong>mawadish</strong> is an example of a VTA verb where the final consonant in the stem is <strong>-sh</strong> in the citation form and a few other forms, but <strong>-s</strong> in many other forms. This is very similar to the verb <strong>miizh</strong> which is in the flashcards, but in that verb the <strong>zh</strong> changes to <strong>n</strong>. The specific forms in which <strong>zh</strong> changes to <strong>n</strong> in <strong>miizh</strong> are exactly the same forms in which the <strong>sh</strong> changes to <strong>s</strong> in <strong>mawadish</strong>. </p>

                        <p>For example: 
                        <br/><strong>nimiinaa</strong> – I give (something) to h/. 
                        <br/><strong>nimawadinaa</strong> – I visit h/. </p>

                        <p><strong>gii-oshkaya’aawi</strong> <b>vs.</b> <strong>ingii-oshkaya’aaw</strong> 
                        <br/>These mean “she was young” and “I was young” respectively. The first person form (I) is missing the final vowel <strong>-i</strong>. This is just the familiar rule that for VAI verbs ending in short vowels, the short vowel disappears in the first and second person singular forms, but not in the third person. </p>

                        <p><b>One more illustration of obviative forms. </b>
                        <br/>The final paragraph showed a switch to talking about Barbara in the 3<sup>rd</sup> person. But if we had stayed in the 4<sup>th</sup> person with her as the obviative (perhaps the speaker was just about to switch back to talking about their mother), that final paragraph would have looked like this: </p>

                        <p>Iniw, nimaamaa wiijikwen, hmm, enh, nimikwenimimaan, ningii-mawadisimaanaan ako, naaningodinong ningii-nibendawimaanaan endaanid.</p>

                    </div>
                </div>
            </main>
        </>
    );
};

export default lesson16;