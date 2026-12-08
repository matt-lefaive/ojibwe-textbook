import React from 'react';
import Title from '../components/title';
import MultiPlayer from '../components/multi-player';
import Sidebar from '../components/sidebar';
import PageButtons from '../components/page-buttons';
import LessonCSS from '../components/lesson-css';

const lesson14 = () => {
    const sidebarLinks = [
        { href: null, title: 'Lesson 14'},
        { href: '14#dialogue', title: 'Dialogue'},
        { href: '14#vii-independent-neutral-negative', title: 'VII Independent Neutral Negative.'},
            {href: '14#michaa', title: 'michaa', nesting: 1},
            {href: '14#gozigwan', title: 'gozigwan', nesting: 1},
            {href: '14#minomaagwad', title: 'minomaagwad', nesting: 1},
        { href: '14#dubitative-form', title: 'Dubitative form'},
        { href: '14#vai-o-verbs', title: 'VAI+O verbs.'},
        { href: '14#the-particle-wiin', title: 'The particle wiin'}
    ];

    const themeColors = ['#8967E6', '#CAB2F7'];

    const pagination = {
        next: {
            href: "/lesson/15",
            text: "Lesson 15"
        },
        prev: {
            href: '/lesson/13',
            text: 'Lesson 13'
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
                        <Title lesson='14' text='*****TITLE*****' />

                        <h2 id='dialogue'>Dialogue</h2>
                        
                        <MultiPlayer 
                            srcs={['/assets/audio/Dialogue_14.mp3', '/assets/audio/Dialogue_14_Slow.mp3']}
                            titles={['Normal', 'Slow']}
                        />

                        <table className='dialogue-table'>
                            <tr>
                                <td>A: Giwii-adaawen na gegoo noongom? </td>
                                <td>A: Do you want to buy something today? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Ningozis manezi makizinan miinawaa wiiwakwaan. Gemaa niwii-adaawenan omaa. Gaye niin, nimanezin babagiwayaan. </td>
                                <td>B: My son needs shoes and a hat. Maybe I will buy them here. And me, I need a shirt. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Nashke! Minonaagwad o’ow babagiwayaan. Onzaam idash michiigad, ganabaj. </td>
                                <td>A: Look! This shirt looks good. But it’s too big I think. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin ganabaj onzaam michiigasinoon. Gaawiin dash wiin minonaagwasinoon. Gaawiin gwech oshkayi’iiwanzinoon. </td>
                                <td>B: I don’t think it’s too big. But it doesn’t look good. It’s not new enough. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Gigozis dash? Onow dash makizinan, onzaam na michaaniwan? </td>
                                <td>A: What about your son? These shoes, are they too big for him? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin ganabaj onzaam michaasininiwan. Gaawiin dash wiin minonaagwasinoon. Oh! Onow makizinan, da-minonaagwadiniwan. Miinawaa gaawiin onzaam isphagindesinoon.  </td>
                                <td>B: I don’t think they’re too big for him. But they don’t look good. Oh! These shoes will look good (on him). And they’re not too expensive. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Gaye niin, niwii-adaawe makizinan. Gidinendam ina minonaagwak onow makizinan? </td>
                                <td>A: Me too, I want to buy shoes. Do you think that these shoes look good (on me)? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin minonaagwasinoon. Miinawaa onzaam agaasaawan. </td>
                                <td>B: They don’t look good. And they’re too small.</td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Onow dash? </td>
                                <td>A: What about these? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin onzaam agaasaasinoon. Gaawiin dash wiin minonaagwasinoon. </td>
                                <td>B: They aren’t too small. But they don’t look good. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Zanagad maamawi awi-maa’ishkamang. Zanagad babaa-niizho-adaaweyang.</td>
                                <td>A: It’s hard going shopping (when we go shopping) together. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin gosha zanagasinoon! Gidaa-bii’! Maagizhaa bakaan adaawewigamigong nawaj biizikiganan atedogenan.  </td>
                                <td>B: Hey, it’s not hard! You have to wait! Maybe a different store will have more clothes. </td>
                            </tr>
                        </table>

                        <h2 id='vii-independent-neutral-negative'>VII Independent Neutral Negative. </h2>

                        <p>At this point in the course we are formally introducing some negative forms for you to memorize. We’ll start with VII as that verb class has the smallest charts. Basically every verb form that you have learned so far (all positive) has an equivalent negative form. You can usually recognize that something is negative because it almost always has <strong>si-</strong> or <strong>zi-</strong> somewhere in the ending. For the independent (non-conjunct) forms, these verbs are almost always paired with the helper word <strong>gaawiin</strong> which can mean “no” on its own, but also can mean something like “not” or “does not” when used to make a negative verb form. We will introduce three verbs for memorization here.</p>
                        
                        <h3 id='michaa'><strong>michaa</strong> - it is big</h3>
                        
                        <table className='full-border'>
                            <tr>
                                <th>subject</th><th>verb</th><th>translation</th>
                            </tr>
                            <tr>
                                <td>0</td>      <td>gaawiin michaasinoon</td>   <td>It is not big.</td>
                            </tr>
                            <tr>
                                <td>0'</td>     <td>gaawiin michaasinini</td>   <td>It is not big for h/.</td>
                            </tr>
                            <tr>
                                <td>0p</td>     <td>gaawiin michaasinoon</td>   <td>They (inan.) are not big. </td>
                            </tr>
                            <tr>
                                <td>0p'</td>    <td>gaawiin michaasininiwan</td><td>They (inan.) are not big for h/.</td>
                            </tr>
                        </table>

                        <p>You will note that the 0 and 0p forms here are identical, even though they are not identical in the positive equivalents (<strong>michaa</strong> and <strong>michaawan</strong>). This presents a bit of a challenge when doing the flashcards. If you are drilling and you see <strong>gaawiin michaasinoon</strong>, your answer in English could be either “It is not big” or “They (inan.) are not big.” In the online world of spaced repetition fans, this is called the problem of synonyms. There are various opinions on how best to handle it, some of which may involve tweaking your Anki settings or cards (if using Anki). Personally, we favour the approach of remembering that these forms have more than one meaning, and trying to think of both meanings when you see one of them. That way, as long as one of the meanings that you thought of shows up on the back of the card, you can count yourself as having gotten it correct.</p>

                        <h3><strong id="gozigwan">gozigwan</strong> - it is heavy</h3>
                        
                        <table className='full-border'>
                            <tr>
                                <th>subject</th><th>verb</th><th>translation</th>
                            </tr>
                            <tr>
                                <td>0</td>      <td>gaawiin gozigwanzinoon</td>   <td>It is not heavy. </td>
                            </tr>
                            <tr>
                                <td>0'</td>     <td>gaawiin gozigwanzinini</td>   <td>It is not heavy for h/.</td>
                            </tr>
                            <tr>
                                <td>0p</td>     <td>gaawiin gozigwanzinoon</td>   <td>They (inan.) are not heavy. </td>
                            </tr>
                            <tr>
                                <td>0p'</td>    <td>gaawiin gozigwanzininiwan</td><td>They (inan.) are not heavy for h/.  </td>
                            </tr>
                        </table>

                        <p>These forms are almost identical to the forms for <strong>michaa</strong>, except that all the endings start with <strong>z</strong> instead of instead of <strong>s</strong>. This is a general rule for verbs that end in <strong>n</strong>. </p>

                        <h3 id='14#minomaagwad'><strong>minomaagwad</strong> - it smells good. </h3>


                        <table className='full-border'>
                            <tr>
                                <th>subject</th><th>verb</th><th>translation</th>
                            </tr>
                            <tr>
                                <td>0</td>      <td>gaawiin minomaagwasinoon</td>  <td>It doesn’t smell good. </td>
                            </tr>
                            <tr>
                                <td>0'</td>     <td>gaawiin minomaagwasinini</td>   <td>It doesn’t smell good to h/.</td>
                            </tr>
                            <tr>
                                <td>0p</td>     <td>gaawiin minomaagwasinoon</td>   <td>They (inan.) don’t smell good. </td>
                            </tr>
                            <tr>
                                <td>0p'</td>    <td>gaawiin minomaagwasininiwan</td><td>They (inan.) don’t smell good to  h/.</td>
                            </tr>
                        </table>

                        <p>For these forms, the final <strong>-d</strong> is dropped and the endings starting with <strong>si-</strong> are added.</p>

                        <p>These three examples pretty much cover all VII verbs. You should be able to conjugate any VII verb for Independent Neutral Negative usage now, using these forms as examples.</p>

                        <p>Please note - <strong>minonaagwad</strong> = it looks good; and <strong>minomaagwad</strong> = it smells good. The only difference is one letter. We actually screwed this up when we originally wrote the dialog for this lesson, and had the characters talking about the clothes smelling good instead of looking good. That’s what you get at a second-hand store! </p>

                        <p><strong>VII obviative forms</strong> – Just a reminder of what these forms are for. They are used in situations where something inanimate has an effect on a third person. It is very common to use it for clothing. So if we are talking about whether a shirt fits my son, we can say <strong>Onzaam michiigadini</strong> – it is too big for him, using the obviative 0’ form. But what if we want to say that it is too big for me? In that case, it would just be the simple 0 form <strong>onzaam michiigad</strong>. The obviative form is only used when there is a third person involved; for first person (me) and second person (you), it is not needed. So we have this sentence in the dialog: <strong>Gidinendam ina minonaagwak onow makizinan?</strong> Do you think that these shoes look good (on me)? We put “on me” in parentheses because there is no part of the Ojibwe sentence that corresponds to it, but it is implied. If we are talking about my son instead, then we use the obviative VII form to mean “on him” or “for him.” </p>

                        <h2 id='14#dubitative-form'>Dubitative form</h2>

                        <p>The last sentence in the dialog introduces a new kind of verb form, known technically as “dubitative.” This relates to the English word “doubt.” This kind of verb is used when you are discussing something hypothetical, which may or may not be true. In the last sentence, we have <strong>atedogenan</strong>. Let’s break this down. The root word here is <strong>ate</strong>, which you have seen before. “It is in a certain place.” The speaker is expressing their view that a different store might have more clothes, compared to the one they are currently shopping in. So we might want to say here that the store has clothes. Unfortunately, that’s a hard sentence to say, because the usual words that we might want to use for “have” like <strong>ayaan</strong> (VTI) and <strong>ayaaw</strong> (VTA), although they call for an inanimate object and an animate object, respectively, they both take an animate subject. The subject of the sentence is <strong>adaawewigamig</strong> - a store. Unfortunately, <strong>adaawewigamig</strong> is an inanimate noun, so it would be weird to use it as a subject of either of those verbs. Rather, a more natural way would be to say “there are clothes in the store.” So in the store gets translated as <strong>adaawewigamigong</strong> - a locative form. Then, for the clothes, we simply say that they are there. So literally the sentence is more like “Maybe in a different store there will be more clothes.” So let’s build up that “maybe there will be” part. First, the word <strong>maagizhaa</strong> can mean maybe. But in addition to that, an Ojibwe speaker here might want to use a dubitative form, because they can’t really be sure whether they will find more clothes elsewhere or not; it’s a hypothetical. It is more hypothetical than some other sentences above. For example, <strong>Onzaam idash michiigad ganabaj</strong> - but I think it’s too big. Here the speaker may also be unsure, but probably they have already made up their mind that the shirt is too big and they won’t buy it. But for the sentence at the end, they really have no idea, so here we had better use a dubitative form.</p> 

                        <p>We start with
                        <br/><strong>ate</strong> - it is in a certain place. 
                        <br/>Making it plural, we get    
                        <br/><strong>atewan</strong> - they (inan.) are in a certain place.</p>

                        <p>To make it dubitative, we use the suffix  <strong>-dog</strong>.</p>

                        <p><strong>atedog</strong> - it might be there. 
                        <br/>And to make that plural, we add a plural ending at the end. 
                        <br/>atedogenan.</p>

                        <p>We aren’t going to teach you all the dubitative conjugations right now - basically every verb form you have already learned also has a dubitative equivalent. However, they are pretty common and you will read and hear them if you are regularly exposed to real Ojibwe. A basic tip for spotting them is that virtually every Independent (A-form) Dubitative verb will have the suffix <strong>-dog</strong> in it somewhere. So whenever you encounter a <strong>-dog</strong>, it indicates some uncertainty on the part of the speaker. The <strong>-dog</strong> suffix does not occur in the Conjunct forms though. They often have <strong>-wen</strong> or <strong>-gwen</strong> instead. We’ll teach this more thoroughly in a future lesson, but it’s worth getting a taste of the dubitative now. </p>

                        <p><strong>Onzaam</strong> - this useful word means “too” as in “too much,” and it can also mean “too much” on its own. Its usage is very similar to English, in that it typically precedes the adjective that it modifies. So if <strong>michaa</strong> is “it is big,” then <strong>onzaam michaa</strong> means “it is too big.” </p>

                        <p><strong>Ganabaj</strong> - This word expresses a bit of uncertainty in an opinion. It is used very much like “I think that…” in English, or “apparently,” “it looks like,” “evidently,” etc. Although we often translate it as “I think that...,” it is not a verb and really doesn’t mean “think” in any literal sense. It is an adverb, similar to “perhaps, maybe, or probably.” </p>

                        <h2><strong>VAI+O verbs</strong></h2>

                        <p>This dialog contains the verb <strong>manezi</strong>, which is translated as “to need.” It can also mean “to lack, to be short something.” This is a peculiar kind of verb referred to as VAI+O, for Verb Animate Intransitive + Object. These verbs can essentially be used like a usual VAI verb, intransitive with no object, or they can be used more like a VTI verb, taking an object.</p>

                        <p>I want to drink (intransitive, no object). 
                        <br/>I want to drink water (transitive, the object is “water).</p>

                        <p>In fact, Ojibwe has a very similar verb for “to drink,” which is a VAI+O verb. It is <strong>minikwe</strong>. 
                        <br/><strong>Niminikwe</strong> - I drink, I am drinking (note: this does not refer specifically to alcohol the way “drink” does in English sometimes).</p> 

                        <p>But with an object, it conjugates more like a VTI verb.
                        <br/>Niminikwen nibi - I drink water.</p> 

                        <p>When one of these verbs is used with an object, it generally adds -n at the end. So, similarly we have: </p>

                        <p><strong>Nimanez</strong> - I am in need, I am needy. (Remember that the final <strong>-i</strong> in verbs like <strong>manezi</strong> drops off in 1<sup>st</sup> person conjugation). 
                        <br/><strong>Nimanezin nibi</strong> - I need water. (Here the <strong>-i</strong> comes back because it is needed between the <strong>z</strong> and the final <strong>-n</strong>; otherwise it would not be pronounceable).</p>

                        <p>This dialog also contains the VAI+O verb <strong>adaawe</strong>. This can be used alone without an object, like: </p>

                        <p><strong>Apane Costco-ing nindadaawe!</strong> - I always buy at Costco! </p>

                        <p>or with an object, using the <strong>-n</strong> ending. </p> 

                        <p><strong>Niwii-adaawen mashkadewaaboo imaa.</strong> - I want to buy coffee there.</p> 

                        <p>If the object is plural, the verb can take the ending <strong>-nan</strong>.</p>

                        <p><strong>Niwii-adaawenan mashkadewaaboo miinawaa doodooshaaboo</strong> - I want to buy coffee and milk.</p> 

                        <p>Note that the conjugation for third person is more drastically different.</p>

                        <p><strong>Adaawe</strong> - S/he buys. This is the standard citation form for VAI verbs, 3rd person singular.</p> 

                        <p><strong>Odadaawen</strong> - S/he buys it. This is a VTI style conjugation. Besides the <strong>-n</strong> at the end, you have the 3rd person prefix <strong>o-</strong>, and since <strong>*oa-</strong> is not pronounceable, we add a <strong>-d-</strong> after it, giving us <strong>odadaawen</strong>.</p> 

                        <p>There are some subtleties in the use of these verbs. For example, if you want to say “I want to buy shoes,” as an English speaker you would likely be tempted to translate that as <strong>*Niwii-adaawenan makizinan</strong>. This is because shoes is plural, both in English and in Ojibwe. However, our language consultant said that that sentence really sounded like the person was intending to buy multiple pairs of shoes, not a single pair. Thus, the speaker was more comfortable with <strong>Niwii-adaawe makizinan</strong>. This is somewhat surprising, as the form <strong>adaawe</strong> is usually intransitive and shouldn’t take an object. But this was the preferred form. </p>

                        <p>Similarly, earlier in the dialog we have <strong>Ningozis manezi makizinan miinawaa wiiwakwaan</strong> - “My son needs shoes and a hat.” Since the object is plural (not only is it a <i>pair</i> of shoes, there is also something else needed), you might be tempted to say <strong>omanezinan</strong> here - s/he needs them (inan). But since this object is somewhat complicated, with a pair of shoes and another singular item, our speaker felt more confortable simply using <strong>manezi</strong>. This shifts the focus to the subject - s/he is in need, s/he is lacking. But you can add the words for what s/he is in need of - “of shoes and a hat.” But no special word is needed for the “of” part. </p>

                        <p>Overall, linguists have noted that the VAI+O conjugation is “unstable,” meaning that the exact grammar of it is a bit uncertain and may vary between speakers or even within a speaker at different times. Thus, to say “I want to buy shoes,” any of the following might be acceptable: 
                            <br/><strong>niwii-adaawe makizinan</strong>    (an intransitive form)
                            <br/><strong>niwii-adaawen makizinan</strong>    (a transitive form with a singular object)
                            <br/><strong>niwii-adaawenan makizinan</strong>    (a transitive form with a plural object)
                        </p>

                        <p><strong>Idash and Igaye vs. dash and gaye</strong>
                            <br/>You will notice in Ojibwe texts and speech that there is some alternation between <strong>dash</strong> and <strong>idash</strong>, and <strong>gaye</strong> and <strong>igaye</strong>. Dictionaries simply say that they are alternate forms of the same thing. Sometimes learners are presented with a grammatical rule saying to use <strong>dash</strong> when the previous word ends in a vowel, and <strong>idash</strong> when it ends in a consonant. This is a useful rule of thumb, but you will find counterexamples. Linguists have pointed out that the forms starting with <strong>i-</strong> represent older forms of the language, which are preserved by some speakers, and dropped by others. This state of affairs can be frustrating for a learner, but it is normal with languages that are primarily oral and not standardized. When you are listening and reading, you can basically think of <strong>igaye</strong> and <strong>gaye</strong> as totally interchangeable. When you are speaking and need to choose which form to use, our best advice is to try your best to imitate the more fluent speakers who you are learning from. 
                        </p>

                        <p><strong>Minonaagwak</strong> – This is the plain conjunct form, “that it looks good,” corresponding to the independent form <strong>minonaagwad</strong> “it looks good.” It didn’t sound natural to our speakers to stick with the independent form in this question “Do you think (that) these shoes look good on me?” Conjuncts are obviously very important in the language and you can’t get by for very long avoiding them entirely. We start teaching full verb charts for conjunct forms in lesson 20. Hang on until then!</p>
                    
                        <p><strong>oshkayi’iiwan</strong> – This word for “it is new” is sometimes seen instead as <strong>oshkaya’iiwan</strong>. Both are correct. The unstressed vowel in the middle is either <strong>a</strong> or <strong>i</strong> depending on the speaker, and they sound very similar. If Ojibwe were to be officially “standardized” as a written national language of a state, no doubt one form would win out over the other, but since that is not the case, there are little variations like this that a learner must deal with.</p> 
                    
                        <p><strong>biizikiganan</strong> – Items of clothing. It’s worth mentioning that this word also has a variant, some speakers lengthen the third <strong>i</strong> so the word is <strong>biizikiiganan</strong>. We think this is less common, but if you come across it, don’t be alarmed. </p>
                    
                        <p><strong>Michiigad</strong> – This VII verb is often used to say that clothing is big, “It (sheet-like) is big.” This is another example of special verbs for objects with certain shape or properties, introduced in lesson 9. The ordinary word for “it is big” would be <strong>michaa</strong>, and although you could use that here and be understood, it is not as natural. Many other examples of special verbs for objects of particular shape can be found in the dictionary, for example: </p>

                        <p><strong>Michaakwad</strong> – It (stick-like) is big. Used for a baseball bat, a pen, etc
                            <br/><strong>Michaabikwad</strong> – It (mineral) is big. Could be used for something made of metal like a screw.
                        </p>

                        <p><strong>awi-</strong>   This is a preverb translated by OPD as “go somewhere to do something, go over there to...” An equivalent preverb is <strong>o-</strong>. Here we used it to express “when we go shopping together – <strong>maamawi ani-maa’ishkamang</strong>. If we didn’t include it, the sentence would mean just “when we shop together,” which still makes sense, but then it doesn’t include the nuance that we are <i>going</i> somewhere to do the activity. Incidentally, <strong>maa’ishkamang</strong> is another conjunct form, the 3<sup>rd</sup> person plural inclusive form of <strong>maa’ishkam</strong>, meaning something like “if/when/that we shop.”</p>

                        <p><strong>gosha</strong> – This is a little filler word, or “discourse particle” that is very hard to translate. You can see various examples of its use in OPD, but we have noted that it tends to be used when a speaker is contradicting or disagreeing with another person. In the dialog, we simply translated it by including “Hey...” at the start of the English sentence. But note that <strong>gosha</strong>, like many discourse participles, usually is the second word of a sentence in Ojibwe. </p>
                    
                        <h2 id='14#the-particle-wiin'>The particle wiin</h2>
                        
                        <p>The dialog contains the sentence <strong>Gaawiin dash wiin minonaagwasinoon</strong>. "But they don't look good." The word <strong>wiin</strong> here is listed in the OPD as "contrastive particle." It could possibly be translated as something like "On the other hand..." and serves to contrast with the previous sentence – They are not too small, but...</p>

                        <p>Don't confuse this with the other meaning of <strong>wiin</strong>, which is a 3rd-person singular pronoun, he or she (or s/he as we use in this course). They are completely different meanings. </p>

                    </div>
                </div>
            </main>
        </>
    )
}

export default lesson14;