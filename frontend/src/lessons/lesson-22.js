import React from 'react';
import Title from '../components/title';
import MultiPlayer from '../components/multi-player';
import Sidebar from '../components/sidebar';
import PageButtons from '../components/page-buttons';
import LessonCSS from '../components/lesson-css';

const lesson19 = () => {
    const sidebarLinks = [
        { href: null, title: 'Lesson 22'},
        { href: '22#dialogue', title: 'Dialogue'},
        { href: '22#vti-conjunct-neutral-positive', title: 'VTI Conjunct Neutral Positive' },
        { href: '22#making-an-animate-verb-inanimate', title: 'Making an animate verb inanimate' },
        { href: '22#mii', title: 'Mii'},
        { href: '22#reciprocals', title: 'Reciprocals'},
        { href: '22#', title: 'Daa- vs da- vs ji-' }
    ];

    const themeColors = ['#EBC21E', '#F5E08C'];

    const pagination = {
        next: {
            href: "/lesson/23",
            text: "Lesson 23"
        },
        prev: {
            href: '/lesson/21',
            text: 'Lesson 21'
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
                        <Title lesson='22' text='' />

                        <h2 id='dialogue'>Dialogue</h2>
                        
                        <MultiPlayer 
                            srcs={['/assets/audio/Dialogue_22.mp3', '/assets/audio/Dialogue_22_Slow.mp3']}
                            titles={['Normal', 'Slow']}
                        />

                        <table className='dialogue-table'>
                            <tr>
                                <td>A: NImbaabaa, gaawiin anokiimagasinoon nimbizindamoomakak. Apegish wii-nanaa’itooyan. </td>
                                <td>A: Dad, my radio isn't working (lit: isn't making sound). I hope you will fix it. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Mii zenagak i’iw… Gaawiiin ingikendanziin giishpin ji-nanaa’itooyaan. </td>
                                <td>B: Hmm, that’s difficult, I don’t know if I could fix it. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Giishpin agindaman mazina’igan, ganabaj gidaa-nanaa’itoon.</td>
                                <td>A: If you read a book, you probably could fix it. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Mii gaa-nanaa’itood niitawis Aandeg nimazinaatesijigan biboonong… giishpin ganawaabandang, maagizhaa odaa-nanaa’itoon. </td>
                                <td>B: (Remember how) my cousin Aandeg fixed my TV set last winter… if he takes a look at it, maybe he could fix it. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Oooh, giishpin gashkitood ji-nanaa’itood Aandeg, nindaa-gichi-minwendam!</td>
                                <td>A: Oooh, if Aandeg could fix it, I’d be so happy! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Apegish maamawi-nanaa’itooyaang. Niinawind Aandeg, ninitaa-wiidanokiindimin. </td>
                                <td>B: Hopefully we could fix it together. Aandeg and I, we work well together. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Giishpin bwaanawitooyeg, inga-azhenaan adaawewigamigong. Mii booch ingiw ge-gashkitoowaad ji-nanaa’itoowaad! </td>
                                <td>A: If you (pl) can’t do it, I’ll take it back to the store. They will definitely fix it! </td>
                            </tr>
                        </table>

                        <h2 id='vti-conjunct-neutral-positive'>VTI Conjunct Neutral Positive</h2>
                        
                        <p>We are burning through the verb conjugations now! In today’s lesson we’ve used a bunch of VTIs, talking about fixing a radio, with various people (potentially) involved. Let’s examine the forms. You will note that there is a fair amount of similarity with the VAI conjunct forms. If you’ve memorized those already, you won’t have too much trouble with these. </p>

                        <table className='full-border'>
                            <tr>
                                <td>1</td>
                                <td>waaband<span style={{color: 'pink'}}>amaan</span></td>
                                <td>if/when/that I see it</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>waaband<span style={{color: 'pink'}}>aman</span></td>
                                <td>if/when/that you see it</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>waaband<span style={{color: 'pink'}}>ang</span></td>
                                <td>if/when/that s/he sees it</td>
                            </tr>
                            <tr>
                                <td>3'</td>
                                <td>waaband<span style={{color: 'pink'}}>aminid</span></td>
                                <td>if/when/that the other (obv) sees it</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>waaband<span style={{color: 'pink'}}>amaang</span></td>
                                <td>if/when/that we (excl.) see it</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>waaband<span style={{color: 'pink'}}>amang</span></td>
                                <td>if/when/that we (incl.) see it</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>waaband<span style={{color: 'pink'}}>ameg</span></td>
                                <td>if/when/that you (pl.) see it</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>waaband<span style={{color: 'pink'}}>amowaad</span></td>
                                <td>if/when/that they (anim.) see it</td>
                            </tr>
                            <tr>
                                <td>X</td>
                                <td>waaband<span style={{color: 'pink'}}>aming</span></td>
                                <td>if/when/that someone sees it</td>
                            </tr>
                        </table>

                        <p>These verb charts are small, because we don’t include separate forms for the objects 0 and 0p, that is, singular and plural objects. This is different than Independent forms, in which we have <strong>niwaabandaan</strong> - I see it, and <strong>niwaabandaanan</strong> - I see them (inan). In the Conjunct, we use the exact same form for singular and plural objects, so both of these would be <strong>waabandamaan</strong>. </p>

                        <p>However, there is a subset of VTI verbs, which the OPD refers to as VTI2, which end in <strong>-oon</strong> in their citation forms. The conjugations for these are slightly different, so we have them in our flashcards too, using the verb <strong>mamoon</strong> - take it. </p>

                        <table className='full-border'>
                            <tr>
                                <td>1</td>
                                <td>mamoo<span style={{color: 'pink'}}>yaan</span></td>
                                <td>if/when/that I take it</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>mamoo<span style={{color: 'pink'}}>yan</span></td>
                                <td>if/when/that you take it</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>mamoo<span style={{color: 'pink'}}>d</span></td>
                                <td>if/when/that s/he takes it</td>
                            </tr>
                            <tr>
                                <td>3'</td>
                                <td>mamoo<span style={{color: 'pink'}}>nid</span></td>
                                <td>if/when/that the other (obv) takes it</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>mamoo<span style={{color: 'pink'}}>yaang</span></td>
                                <td>if/when/that we (excl.) take it</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>mamoo<span style={{color: 'pink'}}>yang</span></td>
                                <td>if/when/that we (incl.) take it</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>mamoo<span style={{color: 'pink'}}>yeg</span></td>
                                <td>if/when/that you (pl.) take it</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>mamoo<span style={{color: 'pink'}}>waad</span></td>
                                <td>if/when/that they (anim.) take it</td>
                            </tr>
                            <tr>
                                <td>X</td>
                                <td>mamoo<span style={{color: 'pink'}}>ng</span></td>
                                <td>if/when/that someone takes it</td>
                            </tr>
                        </table>

                        <p>There are a couple of other “kinds” of VTI verbs referred to in the OPD, VTI3 (e.g. <strong>miijin</strong>) and VTI4 (e.g. <strong>ayaan</strong>) but these are also pretty much identical to VTI2, so we aren’t presenting separate charts for them. As it happens, most of the verbs in the dialog above are VTI2 verbs ending in <strong>-oon</strong>. </p>

                        <h2 id='making-an-animate-verb-inanimate'>Making an animate verb inanimate</h2>

                        <p>The first sentence in the dialog has an interesting characteristic. 
                        <br/><strong>Gaawiin anokiimagasinoon nimbizindamoomakak.</strong> My radio isn't working. 
                        <br/>Radio is <strong>bizindamoomakak</strong>. This is an inanimate noun derived from the VAI verb <strong>bizindam</strong> – s/he listens, plus the inanimate noun <strong>makak</strong> – box (and many related meanings). So it's like "listening box." Since <strong>makak</strong> is inanimate, the longer noun made from it is also inanimate – <strong>bizindaamoomakak</strong>. Now if we want to say that the radio is working, we might want to use the very common verb for "to work" – <strong>anokii</strong>. But there is a problem. <strong>Anokii</strong> is a VAI – it requires an animate subject. But a radio is inanimate, so that won't work grammatically to use them together. Fortunately, Ojibwe has a solution. You can add the suffix <strong>-magad</strong>, which basically turns a VAI into a VII with a related meaning. So to say "it works" for something inanimate, you can say <strong>anokiimagad</strong>. This has the standard conjugations for any VII ending in <strong>-ad</strong> (such as <strong>minomaagwad</strong> – it smells good). So the VII Independent Neutral Negative form is <strong>anokiimagasinoon</strong>. </p>

                        <p>Another example of <strong>-magad</strong> in action starts with the verb <strong>bimise</strong> – s/he flies. If we want to talk about an inanimate thing flying, we can say <strong>bimisemagad</strong>. If we then take this verb and make it into a participle, which is essentially the same form as a changed conjunct, we get <strong>bemisemagak</strong> – an inanimate thing that flies. Can you guess what this means? Yes, it's the word for "airplane." </p>

                        <h2 id='mii'>A bit about mii</h2>

                        <p>In the dialog, we didn’t use any changed conjunct forms as there were no who/what/where/when questions. We did put some preverbs on though. We also used a few plain conjunct forms together with the particle <strong>mii</strong>. Sigh, we’ve been dreading explaining <strong>mii</strong>, but we need to do it sometime so here we go. </p>

                        <p>There is in fact a whole academic paper written about this word, called “All About Mii” by the Ojibwe linguist Brendan Kishketon (previously Brendan Fairbanks). It is an extremely common word in spoken Ojibwe, and there are an endless number of English expressions that one could use to translate it. We can’t do it justice here - you’ll have to pick up the nuances of when to use it by listening to or reading lots of Ojibwe from fluent speakers (although reading that paper can’t hurt). Here are just a few examples to give you the flavour of it. You’ll note that, in most cases, when mii- is used in an expression, the verb takes the Conjunct form. This is not true 100% of the time, but most of the time. Conjunct forms are actually more common in spoken Ojibwe than independent forms are; learners may not realize this because we start with the Independent form in teaching for simplicity’s sake. But this is one reason why Conjunct forms are so common, because since speakers very often start sentences with <strong>mii</strong>. </p>

                        <p><strong>Mii zenagak i’iw.</strong> 
                        <br/>Let's explore how we got to this sentence. The simple independent form of "it is difficult" would be <strong>zanagad i'w</strong>. But using <strong>mii</strong> here gives it a bit more oomph, like "hey, that's hard; wow, that's hard." Since <strong>mii</strong> usually goes with the conjunct form, that would give us <strong>Mii zanagak i'iw</strong>. But the sentence in the dialog still goes one step forward, using a changed conjunct – that is, applying vowel initial change to the verb, giving us <strong>Mii zenagak i'iw</strong>. This is an example of the "conjunct participle," something we previously encountered in lesson 9. <strong>Zenagak</strong> means something like "the one that is difficult." This is used here because we have already identified a specific difficulty – that the radio isn't working, and the speaker is referring to that here. So it sounds a bit better to use the participle form here (changed conjunct) instead of the plain conjunct. </p>

                        <p><strong>Mii</strong> is often used to mean something like “that’s how, that’s when.” As in: </p>

                        <p><strong>Mii gii-maajaayaang.</strong> That’s when we left. 
                        <br/><strong>Mii wii-nanaa’itood.</strong> That’s how he’ll fix it. </p>

                        <p>In the dialog, we have </p>

                        <p><strong>Mii gaa-nanaa’itood niitawis Aandeg nimazinaatesijigan biboonong…</strong>
                        <br/>We translated this as “Remember how my cousin Aandeg fixed my TV last winter.” The speaker doesn’t actually say the words “remember how.” It’s just an idiomatic way of rendering into English the kind of meaning expressed by <strong>mii</strong> here. </p>

                        <p>There are many many uses of <strong>mii</strong> in Ojibwe. Probably many of the dialogs that we have written for this course should have had more <strong>mii</strong> in them to sound more natural. However, because <strong>mii</strong> usually (not 100%) requires the Conjunct form of verbs, we have avoided it, because we hadn’t taught that form yet. Now that we have taught it, our dialogs can start to sound more natural from here on out. </p>

                        <p>One other expression you'll hear a lot is "<strong>mii dash</strong>," which means "and then," or "next." It is used frequently in stories to lead from one part of the action to another. Sometimes it gets contracted into <strong>miish</strong>. </p>

                        <p><strong>Booch</strong> - This word means something like “definitely,” or “necessarily.” It sometimes takes a verb in Independent form, and sometimes in Conjunct. It can also mean “anyway.” <strong>Booch igo nizaagi’aa</strong> – I love h/ anyway. </p>

                        <h2 id='reciprocals'>Reciprocals</h2>

                        <p>Reciprocals are a special verb form in Ojibwe used to indicate that two or more people are doing something to each other. If you recall from the lessons on VTAs, we didn’t really cover a case where two people are both acting on each other; rather, in all our examples, one person was the “doer” and one the “doee.” But there is a way to express it. There is a special verb ending <strong>-di</strong>, sometimes showing up as <strong>-idi</strong> if a vowel is necessary for pronunciation. For example: </p>

                        <p><strong>owaabamaa</strong> - s/he sees the other. 
                        <br/><strong>waabandiwag</strong> - they (anim) see each other. </p>

                        <p>Here, the <strong>m</strong> at the end of <strong>waabam</strong> turns into a <strong>n</strong> because of the <strong>d</strong> that follows it (<strong>md</strong> is considered non-pronounceable). We then have <strong>-di</strong> marking the reciprocal form, and then a pretty standard 3rd person plural ending (as seen in VAI verbs) <strong>-wag</strong>. </p>

                        <p>Interestingly, even though this reciprocal form is basically formed from a VTA verb, the resulting reciprocal form is no longer a VTA. It has no object. Two people are doing something to each other, so neither person can be considered the object; they are both subjects. So the verb ending <strong>-wag</strong> makes perfect sense; it is the standard VAI ending for 3rd person plural. Here are all the common conjugations that exist for the independent form – we have listed only plural forms, because singular forms (e.g. He sees each other) are not very common. However, there is a context in which singular is used; we’ll explain after the chart.  </p>

                        <table className='full-border'>
                            <tr>
                                <td>1p</td>
                                <td>niwaaband<span style={{color: 'pink'}}>imin</span></td>
                                <td>We (excl) see each other. </td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>giwaaband<span style={{color: 'pink'}}>imin</span></td>
                                <td>We (incl) see each other. </td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>giwaaband<span style={{color: 'pink'}}>im</span></td>
                                <td>You (pl) see each other. </td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>waaband<span style={{color: 'pink'}}>iwag</span></td>
                                <td>They (anim) see each other.</td>
                            </tr>
                            <tr>
                                <td>X</td>
                                <td>waaband<span style={{color: 'pink'}}>im</span></td>
                                <td>Some people see each other.</td>
                            </tr>
                        </table>

                        <p>OK, we mentioned that this can in fact be used in the singular. Sometimes one refers to a race or ethnic group in a collective singular, even though it actually refers to multiple people. The most common example is <strong>anishinaabe</strong> – which refers to members of the Anishinaabe people (e.g. Ojibwe speakers although there are also some other groups who use the term Anishinaabe but not Ojibwe, such as the Odawa). So one could say <strong>Apane ojibwemo anishinaabe zagaswe’idid</strong> – “Anishinaabe always speak Ojibwe when they have their ceremonies. Here, <strong>zagaswe’idid</strong> is a (Conjunct form) singular reciprocal employing the <strong>-idi</strong> ending without any plural marker <strong>-wag</strong> (<strong>-waad</strong> in Conjunct), and then the <strong>-d</strong> ending marks the Conjunct. In the Independent form, you could say something like <strong>Omaa zagaswe’idi anishinaabe</strong> – “Anishinaabe have their ceremonies here.” </p>

                        <p>We don’t have special flashcards for these in our verb conjugation flashcard deck, because they are just ordinary VAIs. The key part is the ending <strong>-di</strong>. </p>

                        <p>Reciprocals come from VTAs. They sometimes seem to mean that that two people are doing something together, with each other, not necessarily to each other. But if you dig deeper, you can see that they still come from VTA’s. Recall that in the lesson about powwows we taught the word <strong>niimi’idiwag</strong> - they dance together, they dance with each other. This reminds us of the word <strong>niimi</strong>  - s/he dances, but actually it comes from the VTA <strong>niimi’</strong> – make h/ dance. </p>

                        <p>Here’s a breakdown of the form in the dialog: </p>

                        <p><strong>anokii</strong> - s/he works. 
                        <br/>Add the preverb <strong>wiid-</strong> (sometimes <strong>wiij-</strong> or <strong>wiiji-</strong>) meaning “together,” and a VTA ending <strong>m</strong>, we get the VTA
                        <br/><strong>wiidanokiim</strong> - work with h/</p>

                        <p>Then we turn this into a reciprocal: 
                        <br/><strong>wiidanokiindiwag</strong> - They work together. </p>

                        <p>In this case, we want to say “we work together: 
                        <br/><strong>niwiidanokiindimin </strong></p>

                        <p>Then we also want to add the preverb <strong>nitaa-</strong> meaning “skillfully, good at.” It goes after the initial prefix <strong>ni-</strong>, giving us 
                        <br/><strong>ninitaa-wiidanokiindimin</strong> - We work together well. </p>

                        <p><strong>Nitaa-</strong> can also mean “often.” <strong>Nitaa-zagaswaa</strong> – “s/he smokes a lot / often.” </p>

                        <h2 id='daa-vs-da-vs-ji'>Daa- vs da- vs ji-</h2>

                        <p>Now it's time to explain one of the most confusing little bits of Ojibwe grammar. It's already confusing even within one dialect, but there is a bit of dialect variation to make it even worse. You have seen some tense marking preverbs like: </p>

                        <p><strong>ga-</strong> future tense definite – I will go there, <strong>ninga-izhaa iwidi</strong>. This is used with prefixes <strong>ni-</strong>, <strong>gi-</strong>, <strong>o-</strong>.</p>
	
                        <p><strong>da</strong> – another form of <strong>ga-</strong>, but used when there is no prefix. <strong>Da-minwendaagwad</strong> – It will be fun. </p>

                        <p><strong>wii-</strong> future tense possible (changes to <strong>waa-</strong> with initial change) – I could do it, I'm willing to do it, I guess.</p> 

                        <p><strong>gii-</strong> past tense definite (changes to gaa- with initial change).</p> 

                        <p>Then we have <strong>daa-</strong>. This is even more wishy-washy and uncertain than <strong>wii-</strong>. It indicates possibility (I could), necessity (I should), obligation (I ought to), willingness (I would... but). 
                        <br/>In the dialog, we use this preverb a lot to talk about fixing the TV – if you read a book, maybe you could do it. Maybe my cousin Andeg could do it...</p>

                        <p>OK, that's not so bad. The tricky part is that when the verb is in the plain conjunct form, it <strong>daa-</strong> changes form to <strong>ji-</strong>. At least, that's true in most of Minnesota. In some more Northern or Eastern regions, the plain conjunct form is <strong>-da</strong> instead. But we are focusing on central Minnesota, so we go with <strong>ji-</strong>. </p>

                        <p>Now, <strong>ji-</strong> can also be used to mean "in order to" or just "to." We saw that in lesson 18. </p>

                        <p>Also (don't shoot the messenger), <strong>ji-</strong> can also be used as the plain conjunct form of <strong>ga-/da-</strong> (the more definite future tense). </p>

                        <p>We have two sentences in the dialog using <strong>ji-</strong>. </p>

                        <p><strong>giishpin gashkitood ji-nanaa’itood Aandeg</strong>
                        <br/>if Aandeg could fix it...</p>

                        <p><strong>Apegish maamawi ji-nanaa’itooyaang.</strong>
                        <br/>Hopefully we could fix it together. </p>

                        <p>In both of these examples, it is pretty clear from context that the conjunct <strong>ji-</strong> corresponds to the "possible future" <strong>daa-</strong> as it would appear in the independent form, and not to the "definite future" <strong>ga-/da-</strong>. This is because we are using it with words like <strong>giishpin</strong> (if), and <strong>apegish</strong> (hopefully). It doesn't sound too certain! </p>

                        <p>All the variations of these words are described in the OPD on these two pages:  </p>

                        <p><a href='https://ojibwe.lib.umn.edu/main-entry/daa-pv-tns'>https://ojibwe.lib.umn.edu/main-entry/daa-pv-tns</a></p>

                        <p><a href='https://ojibwe.lib.umn.edu/main-entry/ji-pv-tns'>https://ojibwe.lib.umn.edu/main-entry/ji-pv-tns</a></p>

                        <p>It's pretty dense reading though. You will get a feel for how to use these small word parts through continued exposure to the language, don't worry. And it's important to go with the particularities of whatever dialect you are learning. </p>

                    </div>
                </div>
            </main>
        </>
    );
};

export default lesson19;