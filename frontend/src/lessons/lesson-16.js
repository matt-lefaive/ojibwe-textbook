import React from 'react';
import Title from '../components/title';
import MultiPlayer from '../components/multi-player';
import Sidebar from '../components/sidebar';
import PageButtons from '../components/page-buttons';
import LessonCSS from '../components/lesson-css';

const lesson16 = () => {
    const sidebarLinks = [
        { href: null, title: 'Lesson 16'},
        { href: '16#dialogue', title: 'Dialogue'},
        { href: '16#vti-independent-neutral-negative', title: 'VTI Indendepent Neutral Negative'},
            { href: '16#waabandan', title: 'Waabandan', nesting: 1 },
            { href: '16#mamoon', title: 'Mamoon', nesting: 1 },
        { href: '16#color-terms', title: 'Color terms'},
        { href: '16#word-parts', title: 'Word parts'}
    ];

    const themeColors = ['#B2F252', '#D4F2A7'];

    const pagination = {
        next: {
            href: "/lesson/17",
            text: "Lesson 17"
        },
        prev: {
            href: '/lesson/15',
            text: 'Lesson 15'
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
                        <Title lesson='16' text='*****TITLE*****' />

                        <h2 id='dialogue'>Dialogue</h2>
                        
                        <MultiPlayer 
                            srcs={['/assets/audio/Dialogue_16.mp3', '/assets/audio/Dialogue_16_Slow.mp3']}
                            titles={['Normal', 'Slow']}
                        />

                        <table className='dialogue-table'>
                            <tr>
                                <td>A: Giwaabandaan ina i’iw bikwaakwad? Geget onizhishin! </td>
                                <td>A: Do you see that ball? It’s really nice! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Aandi bikwaakwad? Gaawiin niwaabandanziin.</td>
                                <td>B: Where’s the ball? I don’t see it. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Iwedi! Biinji-wiigwaasinaaganing. Bebakaan bikwaakwadoon atewan. 
                                    <br/>**ODINOO’AANAAN BIKWAAKWADOON AABAJITOOD ODOON.**
                                </td>
                                <td>A: Over there! In the birch basket. There are various different balls there. 
                                    <br/>**HE POINTS TO THE BALLS USING HIS MOUTH**
                                </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin mashi niwaabandanziinan. Aaniindi?</td>
                                <td>B: I still don’t see them. Where? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Iwedi, anaamaya’ii waasechiganing. </td>
                                <td>A: There, under the window. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Aaah, niwaabandaanan. Giwii-aabajitoon ina?</td>
                                <td>B: Aaah, I see them. You want to use it?</td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Gawiin dinowa enaandegin bikwaakwadoon nindaabajitoosiimin. Wezaawaagin eta nindaabajitoomin. </td>
                                <td>A: No, we don’t use balls colored like that. We only use orange ones.</td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin ina gaye wiin gigozis odoodaminwaadanziin gichi-bikwaakwad? </td>
                                <td>B: Doesn’t your son also play with a basketball? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Enh. Aanawigo, gaye wiinawaa, ingiw gwiiwizensag, gaawiin bakaan enaandegin gichi-bikwaakwadoon odaabajitoosiinaawaan. Wezaawaagin eta go. </td>
                                <td>A: Yes. However, they too, those boys, they don’t use different colored basketballs either. Only orange ones. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Taayaa, geget onizhishin i’iw wezhaawashkwaag. </td>
                                <td>B: Too bad, that blue one is really nice. </td>
                            </tr>
                        </table>

                        <h2 id='vti-independent-neutral-negative'>VTI Independent Neutral Negative</h2>

                        <p>These verbs are for an animate subject and an inanimate object. The conjugations are pretty straightforward if you already know the positive forms. We’ve selected two verbs for you to drill with flashcards. </p>

                        <h3 id='waabandaan'>Waabandan - see it.</h3>

                        <table className='full-border'>
                            <tr>
                                <th>person</th><th>verb</th><th>translation</th>
                            </tr>
                            <tr>
                                <td>1 → 0</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>ni</span>waaband<span style={{color: 'pink'}}>anziin</span></td><td>I don’t see it.</td>
                            </tr>
                            <tr>
                                <td>1 → 0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>ni</span>waaband<span style={{color: 'pink'}}>anziinan</span></td><td>I don’t see them (inan).</td>
                            </tr>    
                            <tr>    
                                <td>2 → 0</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>waaband<span style={{color: 'pink'}}>anziin</span></td><td>You don’t see it. </td>
                            </tr>    
                            <tr>    
                                <td>2 → 0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>waaband<span style={{color: 'pink'}}>anziinan</span></td><td>You don’t see them (inan). </td>
                            </tr>
                            <tr>    
                                <td>3 → 0</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>o</span>waaband<span style={{color: 'pink'}}>anziin</span></td><td>S/he doesn’t see it. </td>
                            </tr>    
                            <tr>    
                                <td>3 → 0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>o</span>waaband<span style={{color: 'pink'}}>anziinan</span></td><td>S/he doesn’t see them (inan.)</td>
                            </tr>    
                            <tr>    
                                <td>3' → 0/0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>waaband<span style={{color: 'pink'}}>anziinini</span></td><td>The other doesn’t see it/them.</td>
                            </tr>    
                            <tr>
                                <td>1p → 0/0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>ni</span>waaband<span style={{color: 'pink'}}>anziimin</span></td><td>We (excl) don’t see it/them.</td>
                            </tr>
                            <tr>
                                <td>21 → 0/0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>waaband<span style={{color: 'pink'}}>anziimin</span></td><td>We (incl) don’t see it/them.</td>
                            </tr>
                            <tr>    
                                <td>2p → 0</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>waaband<span style={{color: 'pink'}}>anziinaawaa</span></td><td>You (pl) don’t see it.</td>
                            </tr>
                            <tr>   
                                <td>2p → 0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>waaband<span style={{color: 'pink'}}>anziinaawaan</span></td><td>You (pl) don’t see them.</td>
                            </tr>
                            <tr>    
                                <td>3p → 0</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>o</span>waaband<span style={{color: 'pink'}}>anziinaawaa</span></td><td>They (anim) don’t see them (inan).</td>
                            </tr>
                            <tr>    
                                <td>3p → 0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>o</span>waaband<span style={{color: 'pink'}}>anziinaawaan</span></td><td>They (anim) don’t see them (inan).</td>
                            </tr> 
                            <tr>   
                                <td>X → 0/0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> waaband<span style={{color: 'pink'}}>anziim</span></td><td>It is seen/they (inan) are seen.</td>
                            </tr>
                        </table>

                        <h3 id='mamoon'>Mamoon - take it.</h3>

                        <table className='full-border'>
                            <tr>
                                <th>person</th><th>verb</th><th>translation</th>
                            </tr>
                            <tr>
                                <td>1 → 0</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>ni</span>mam<span style={{color: 'pink'}}>oosiin</span></td><td>I don’t take it.</td>
                            </tr>
                            <tr>
                                <td>1 → 0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>ni</span>mam<span style={{color: 'pink'}}>oosiinan</span></td><td>I don’t take them (inan).</td>
                            </tr>    
                            <tr>    
                                <td>2 → 0</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>mam<span style={{color: 'pink'}}>oosiin</span></td><td>You don’t take it. </td>
                            </tr>    
                            <tr>    
                                <td>2 → 0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>mam<span style={{color: 'pink'}}>oosiinan</span></td><td>You don’t take them (inan). </td>
                            </tr>
                            <tr>    
                                <td>3 → 0</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>o</span>mam<span style={{color: 'pink'}}>oosiin</span></td><td>S/he doesn’t take it. </td>
                            </tr>    
                            <tr>    
                                <td>3 → 0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>o</span>mam<span style={{color: 'pink'}}>oosiinan</span></td><td>S/he doesn’t take them (inan.)</td>
                            </tr>    
                            <tr>    
                                <td>3' → 0/0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>mam<span style={{color: 'pink'}}>oosiinini</span></td><td>The other doesn’t take it/them.</td>
                            </tr>    
                            <tr>
                                <td>1p → 0/0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>ni</span>mam<span style={{color: 'pink'}}>oosiimin</span></td><td>We (excl) don’t take it/them.</td>
                            </tr>
                            <tr>
                                <td>21 → 0/0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>mam<span style={{color: 'pink'}}>oosiimin</span></td><td>We (incl) don’t take it/them.</td>
                            </tr>
                            <tr>    
                                <td>2p → 0</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>mam<span style={{color: 'pink'}}>oosiinaawaa</span></td><td>You (pl) don’t take it.</td>
                            </tr>
                            <tr>   
                                <td>2p → 0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>gi</span>mam<span style={{color: 'pink'}}>oosiinaawaan</span></td><td>You (pl) don’t take them.</td>
                            </tr>
                            <tr>    
                                <td>3p → 0</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>o</span>mam<span style={{color: 'pink'}}>oosiinaawaa</span></td><td>They (anim) don’t take them (inan).</td>
                            </tr>
                            <tr>    
                                <td>3p → 0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> <span style={{color: 'pink'}}>o</span>mam<span style={{color: 'pink'}}>oosiinaawaan</span></td><td>They (anim) don’t take them (inan).</td>
                            </tr> 
                            <tr>   
                                <td>X → 0/0p</td><td><span style={{color: 'lightblue'}}>gaawiin</span> mam<span style={{color: 'pink'}}>oosiim</span></td><td>It is seen/they (inan) are taken.</td>
                            </tr>
                        </table>
                        
                        <h2 id='color-terms'>Color terms:</h2> 
                        
                        <p>We are going to discuss some of the grammar used in describing colours, starting with the basic verb <strong>ozaawaa</strong> – it is yellow/brown. But first you may be wondering why the speaker uses this word to describe a basketball. Aren’t basketballs orange? Talking about a standard, NBA-style basketball here. Yes, in English we think of it as orange. But our speaker felt that <strong>ozaawaa</strong> is the first word that comes to mind when describing the colour of a basketball, and other consultants agreed. It’s not that you can’t specify the colour orange in Ojibwe – some people use the word <strong>miskozaawaa</strong>. This verb is kind of a combination of <strong>miskwaa</strong> - it is red, and <strong>ozaawaa</strong> - it is yellow/brown. Another word sometimes used is <strong>okosimaaninaande</strong> – it is pumpkin-colored. But these are very precise; you might use them when naming crayons or paint swatches. To pick out an orange basketball as opposed to a blue one, <strong>ozaawaa</strong> is the natural one to use. Sometimes colour terms don’t map onto each other perfectly across languages. There is also often confusion related to blue and green being mapped onto a single word in other languages (such as Japanese), and that’s the case with Ojibwe too. “<strong>OzhaawashkwaaM</strong> – it is blue/green,” covers both in everyday usage.</p> 

                        <h2 id='participles'>Participles:</h2>

                        <p>We’ve got some participles in here, mainly used to express color. We introduced these in lessons 8 and 9. In most cases, the participle is the same as a changed conjunct form. So we have a basic verb <strong>ozaawaa</strong> - it is yellow/brown.</p> 

                        <p>So, to make it a participle, first you can convert the Independent form to the plain conjunct form - <strong>ozaawaag</strong> - if/when/that it is yellow. Then to say the one that is yellow, the yellow thing, the yellow one, etc., we have to make this verb function as a noun. To do so, we apply the initial change, so the initial vowel <strong>o-</strong> changes to <strong>we-</strong>.  The resulting form, <strong>wezaawag</strong>, is a changed conjunct form, and not necessarily always a participle. For example, you could use it as a changed conjunct verb in a question:</p> 

                        <p><strong>Awegonen wezaawag?</strong> What is yellow? (E.g. the ball or the pen?)</p>

                        <p>Used like this, it’s not acting like a noun, it’s still functioning as a verb. But as we mentioned, it can also be a participle, a verb form or phrase that functions as a noun, meaning “the yellow one” or more literally “the one that is yellow.” Participles and changed conjunct forms are almost identical in Ojibwe; there are just a few cases where they are different, mainly having to do with third-person plurals. We will save that for a future lesson, because it mostly applies to other verb types besides VII (the simplest type, that we’re starting with), and also because it varies across dialects in very significant ways. So for now, you can think of changed conjuncts and participles as pretty much identical in form, but keep in mind that there will come a point further on in your learning where they do diverge, which is one of the reasons that we are emphasizing that they are separate concepts.  Now, for a VII participle, it can take a plural ending, which is usually <strong>-in</strong>. So later in the dialog we have <strong>Wezaawaagin eta go aabadadoon</strong> - We only use yellow (or orange) ones. <strong>Wezaawaagin</strong> is a plural participle meaning “(the) yellow ones.” <strong>Aabadadoon</strong> is the plural form of <strong>aabadad</strong> – it is used. So literally the speaker is saying “Only yellow ones are used.” A more natural English translation is “We only use yellow ones,” but you will note that there isn’t actually any “We” in the Ojibwe version. This kind of expression is very common in Ojibwe.</p>

                        <h2 id='word-parts'>Word parts</h2>
                        
                        <p><strong>Wiigwaasinaaganing</strong> - In the birch basket. Many Ojibwe words are made up of different parts that have their own meaning, but are not necessarily full words. In linguistics, these are called “morphemes.” Let’s break this big word down and see what some of the morphemes, or word parts, are. 
                        <br/>At the end, we have <strong>-ing</strong>. This is a locative ending, meaning in this case “in.” So the word seems to mean “In the <strong>wiigwaasinaagan</strong>.” That word contains <strong>wiigwaas</strong>, which is itself a word meaning birch bark. This is a very useful and important traditional material for the Ojibwe and other Indigenous groups in the Great Lakes region, used for making all sorts of everyday items. Then we have <strong>-inaagan</strong>. This contains a morpheme that is not generally able to be a freestanding word on its own, <strong>-naagan</strong>. The Ojibwe People’s Dictionary does list word parts like these, although they can be hard to find. We have this entry: 
                        <br/><a href='https://ojibwe.lib.umn.edu/word-part/naagan-final'>https://ojibwe.lib.umn.edu/word-part/naagan-final</a></p>

                        <p>You can see that it is labelled as a “final.” This means that it combines with other word parts, but it generally goes in the last position to end the word. Other word parts may be labelled as “initial,” meaning that they usually begin a word, or as “medial,” meaning that they come in the middle. Here is an example from the dictionary: </p>

                        <p><a href='https://ojibwe.lib.umn.edu/main-entry/giziisaginan-vti'>https://ojibwe.lib.umn.edu/main-entry/giziisaginan-vti</a></p>

                        <p>This is an entry for a whole word, but it very helpfully breaks down the parts, as this word has an initial, a medial, and a final word part. Not all composite words have all three parts like that. </p>

                        <p>Getting back to our final word part here, <strong>-naagan</strong>, it means some kind of vessel for holding things, like a bowl, plate, dish, generally something wider than a cup, something bowl-like. We do have a complete word <strong>onaagan</strong>, meaning a dish or a plate, but it is helpful to realize that the <strong>o-</strong> beginning is not part of the word part <strong>-naagan</strong>, but a separate piece. In the word in the dialog, <strong>wiigwaasinaaganing</strong>, we have the letter <strong>-i-</strong> connecting the two word parts <strong>wiigwaas</strong> and <strong>-naagan</strong>. There has to be a vowel there, as it wouldn’t sound right in Ojibwe to just join the <strong>s</strong> directly with the following <strong>w</strong>, but sometimes it’s hard to predict what that vowel will be. <strong>-i-</strong> and <strong>-o-</strong> are the most common. </p>

                        <p><b>**HE POINTS WITH HIS MOUTH**</b> - We included this note in the dialog as it is a good place to teach this important part of Ojibwe culture. Ojibwe people seldom point with their finger as westerners do. They usually point with their lips to direct the listener’s attention to a particular direction or point in space. Our speaker, who is from the "Border Lakes" region in Minnesota, preferred to describe this pretty literally, saying something like "he points to the balls with his mouth." There is another verb for this that you might encounter, although it was not preferred by our speaker. The word is <strong>izhidooneni</strong>. Conveniently enough for our explanations, this is another word consisting of 3 parts, an initial, a medial, and a final. As you can see in the OPD entry: </p>

                        <p><a href='https://ojibwe.lib.umn.edu/main-entry/izhidooneni-vai'>https://ojibwe.lib.umn.edu/main-entry/izhidooneni-vai</a></p>

                        <p>First, we have <strong>izhi-</strong>, a relative root meaning “in a certain way,” or “in a certain direction.” Because this is a relative root, it should relate to another part of the sentence, so the word <strong>izhidooneni</strong> should appear with something in the sentence providing more information, such as in the example in the dictionary entry - <strong>Zhaawanong gii-izhidooneni</strong>. He pointed to the south with his lips. </p>

                        <p>Notably, <strong>izhi-</strong> sometimes appears in other forms, like <strong>in-</strong> or just <strong>i-</strong>. The alternation between <strong>zh</strong> and <strong>n</strong> occurs frequently in Ojibwe, and linguists sometimes use the capital letter <strong>N</strong> to refer to a sound that can alternately appear as one or the other. That’s why in that dictionary entry, this initial word part is indicated as <strong>iN-</strong>. </p>

                        <p>Next, we have <strong>-doone-</strong>, a medial referring to the mouth. You see this in words like <strong>giziidoone’o</strong> - s/he wipes h/ mouth, and with the nominalizer final <strong>-n</strong> (meaning something that turns the word into a noun), we get <strong>giziidoone’on</strong> - a napkin. </p>

                        <p>Finally, the dictionary gives us the final <strong>-ni</strong>, s/he moves a body part. You can see lots of example words with this here: </p>

                        <p><a href='https://ojibwe.lib.umn.edu/word-part/ni-final'>https://ojibwe.lib.umn.edu/word-part/ni-final</a></p>

                        <p>Since the point of this course is to teach Ojibwe through digital flashcards, it’s worth mentioning that we decided not to provide flashcards for individual word parts, but only for whole words (with a few exceptions). You could certainly make flashcards for word parts if you want to. But we have found that you tend to learn these word parts anyway in the course of learning various different whole words that contain them. So you might initially memorize a word like <strong>izhidooneni</strong> as a whole item without thinking about how it breaks down, and then you may realize later on how to break it down as your knowledge grows. This will happen over and over as you pick up the language, and it will make it easier for you to learn new words as you start to recognize their parts.</p>

                        <p><strong>Bikwaadwadong izhidooneni</strong> – As we mentioned, <strong>izhidooneni</strong> contains a relative root <strong>izhi-</strong>, and so the sentence should indicate what he’s pointing at. Since he’s pointing at the balls, we say <strong>bikwaadadong</strong>. This is a locative form, meaning located with the balls – you might use a preposition in English like in, on, at, towards depending on the context. One ball is <strong>bikwaakwad</strong>. Balls (plural) would be <strong>bikwaakwadoon</strong>, but you don’t include the plural in the locative form. However, knowing the plural helps you know how to form the locative. Many nouns have the plural ending <strong>-an</strong>, which corresponds to a locative ending <strong>-ing</strong>. 
                        <strong>jiimaanan</strong> – the boats. <strong>jiimaaning</strong> – in the boat, or in the boats. </p>

                        <p>Similarly, words that have the plural <strong>-oon</strong> use <strong>-ong</strong> for the locative.
                        <br/><strong>bikwaakwadoon</strong> – the balls. <strong>bikwaakwadong</strong> – at (or in) the balls. </p>

                        <p><strong>Aandi vs aaniindi</strong>
                        <br/>Both of these words mean “where?” The OPD has an entry for <strong>aaniindi</strong> saying “<i>aandi</i> is the usual way of asking where; <i>aaniindi</i> is an emphatic form.” So they can be used somewhat interchangeably. However, our speaker felt it sounded more natural to say <i>aaniindi</i> on its own as a complete sentence - Where? Elsewhere in the dialog we have “<strong>Aandi bikwaakwad?</strong>`” - Where’s the ball? However, the examples in the OPD do have <strong>Aaniindi</strong> incorporated into sentences as well.</p>

                        <p><strong>Gaawiin ina gigozis gaye wiin odaabajitoosiin gichi-bikwaakwad? </strong>
                        <br/>This is a "negative question," translated "Doesn't your son also use a basketball?" It functions similar to the English version, in that the speaker expects the answer to be yes, he does use a basketball, and is seeking to confirm. The usual way to word this is to start with <strong>gaawiin ina</strong>, with <strong>ina</strong> occurring in the second position of the sentence as usual. </p>

                        <p><strong>Aanawigo</strong> – This is sort of a contraction of <strong>aanawi igo</strong>. <strong>Aanawi</strong> means "although, anyhow, but, despite." <strong>Igo</strong> is one of those little particles that are very hard to translate; it's listed in OPD as "emphatic word." If you come across a word that you can't find in a dictionary and it ends in <strong>-go</strong>, it might be worthwhile dropping the <strong>-go</strong> when you search for it!</p> 


                    </div>
                </div>
            </main>
        </>
    );
};

export default lesson16;