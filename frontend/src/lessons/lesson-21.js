import React from 'react';
import Title from '../components/title';
import MultiPlayer from '../components/multi-player';
import Sidebar from '../components/sidebar';
import PageButtons from '../components/page-buttons';
import LessonCSS from '../components/lesson-css';

const lesson19 = () => {
    const sidebarLinks = [
        { href: null, title: 'Lesson 21'},
        { href: '21#dialogue', title: 'Dialogue'},
        { href: '21#other-notes', title: 'Other notes'},
            { href: '21#telling-time', title: 'Telling time', nesting: 1},
            { href: '213asking-why', title: 'Asking why', nesting: 1}
    ];

    const themeColors = ['#EBC21E', '#F5E08C'];

    const pagination = {
        next: {
            href: "/lesson/22",
            text: "Lesson 22"
        },
        prev: {
            href: '/lesson/20',
            text: 'Lesson 20'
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
                        <Title lesson='21' text='VAI Conjunct Positive' />

                        <h2 id='dialogue'>Dialogue</h2>
                        
                        <MultiPlayer 
                            srcs={['/assets/audio/Dialogue_21.mp3', '/assets/audio/Dialogue_21_Slow.mp3']}
                            titles={['Normal', 'Slow']}
                        />

                        <table className='dialogue-table'>
                            <tr>
                                <td>A: Aaniin endaso-diba'iganek waa-goshkoziyan waabang gigizheb? </td>
                                <td>A: What time will you wake up tomorrow? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Hmm, gaawiin ingikendanziin. Giishpin goshkoziyaan ingodwaaso-diba’iganek, gaawiin ninga-bezikaasiin. Wiinge dash ninga-ayekoz. </td>
                                <td>B: Hmm, I don’t know. If I wake up at 6 o’clock, I won’t be late. But I’ll be really tired. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Giishpin goshkoziyan niizhwaaso-diba’iganek, geget giga-bezikaa.</td>
                                <td>A: If you get up at seven o’clock, you’ll definitely be late. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gisayenh apane go wayiiba dagoshin. Aaniin apii gweshkozid wiin? </td>
                                <td>B: Your (older) brother always arrives early. What time does he wake up? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Apane goshkozi gichi-wayiiba. Maagizha naano-diba’iganek. Endaso-giizhik ningo-diba’igan babaamibatoo oodenaang. </td>
                                <td>A: He always wakes up very early. Maybe five o’clock. Every day he runs around the city for an hour. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Aaniin? Aaniin dash apane wenji-babaamibatood ? </td>
                                <td>B: What? Why does he run (around) so much? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Wii-kagwejikazhiwe gabe-gikendaasoowigamigong. </td>
                                <td>A: He wants to race in University. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Taayaa! Giisphin gikinawaabiyaan, geget ninga-ayekoz. Maagizhaa ninga-onzaamingwaam!  </td>
                                <td>B: Too bad! If I follow that, I’ll really be tired. I could oversleep! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Giishpin naasaab apii goshkoziyang, ganabaj gidaa-gashkitoomin. </td>
                                <td>A: If we wake up together, I think we could do it. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Ganabaj gigiiwanaadiz! </td>
                                <td>B: I think… You're crazy! </td>
                            </tr>
                        </table>

                        <p>Today’s verb form is the VAI Conjunct Neutral Positive. We have been introduced to it before, but now it’s time for the full verb chart. </p>

                        <table className='full-border'>
                            <tr>
                                <td>1</td>
                                <td>anwebi<span style={{color: 'pink'}}>yaan</span></td>
                                <td>if/when/that I sit resting</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>anwebi<span style={{color: 'pink'}}>yan</span></td>
                                <td>if/when/that you sit resting</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>anwebi<span style={{color: 'pink'}}>d</span></td>
                                <td>if/when/that s/he sits resting</td>
                            </tr>
                            <tr>
                                <td>3'</td>
                                <td>anwebi<span style={{color: 'pink'}}>nid</span></td>
                                <td>if/when/that the other (obv) sits resting</td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>anwebi<span style={{color: 'pink'}}>yaang</span></td>
                                <td>if/when/that... we (excl.) sit resting</td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>anwebi<span style={{color: 'pink'}}>yang</span></td>
                                <td>if/when/that... we (incl.) sit resting</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>anwebi<span style={{color: 'pink'}}>yeg</span></td>
                                <td>if/when/that... you (pl.) sit resting</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>anwebi<span style={{color: 'pink'}}>waad</span></td>
                                <td>if/when/that... they (anim.) sit resting</td>
                            </tr>
                            <tr>
                                <td>X</td>
                                <td>anwebi<span style={{color: 'pink'}}>ng</span></td>
                                <td>if/when/that... someone sits resting</td>
                            </tr>
                        </table>

                        <p>A striking thing about the Conjunct forms is that they do not use prefixes at all. This is an absolute rule in Ojibwe - no personal prefixes on Conjunct conjugations. You may have a different prefix coming before the verb though, such as to express tense, e.g. </p>

                        <p><strong>Giishpin gii-izhaad imaa…</strong> If s/he went there… </p>

                        <p>Here the past tense prefix <strong>gii-</strong> comes before the verb form, as we’ve seen before. But the conjugations themselves that express person are all done through suffixes alone. So you are learning a very useful set of suffixes here - <strong>yaan, yan, d, nid, yaang, yang, yeg, waad, ng</strong>. These will also show up in some cases when you get to the VTA Conjunct verb charts with 70 lines - the same 70 lines that you saw in the VTA Independent form charts (lessons 17-19), but the Conjunct equivalents, and they all start with the verb stem and add suffixes from there. </p>

                        <p>You’ve seen a mix of plain conjuncts and changed conjuncts in this dialog. The plain conjuncts are: </p>

                        <p><strong>goshkoziyaan 
                        <br/>goshkoziyan 
                        <br/>gikinawaabiyaan
                        <br/>goshkoziyang </strong></p>

                        <p>You’ll note that all of these plain conjunct forms come after the word <strong>Giishpin</strong>, meaning “if.” This is a very common usage for plain conjunct. You might also see it after <strong>apii</strong> meaning the non-question form of “when,” e.g. “When I grow up.” Another common place to see conjuncts is inside questions alongside question words (who, what, where etc). In this case, the initial vowel change applies to give you the changed conjunct form. </p>

                        <p><strong>waa-goshkoziyan</strong> - here the tense marking preverb <strong>wii-</strong> accepts the initial change, become <strong>waa-</strong>. </p>

                        <p><strong>Aaniin apii gweshkozid a’aw?</strong> When does he wake up? Here there is no preverb to take the initial change, so instead it applies to the <strong>-o-</strong> in <strong>goshkozi</strong>, changing to <strong>-we-</strong>.</p> 

                        <h2 id='other-notes'>Other notes</h2>

                        <h3 id='telling-time'>Telling time</h3>

                        <p>"What time is it" is <strong>Aaniin endaso-diba'iganeg?</strong> We'll explain the grammar of this. We start with <strong>diga'igan</strong> – an hour (or a mile). The OPD calls this an adverb (adv num), not a noun. There is a verb formed from it – <strong>diba-igane</strong> VII, "it is a certain hour." Note that some speakers say <strong>diba'iganed</strong> instead for this verb. Now, we add to this a preverb <strong>daso-</strong> (pv rel), which means "a certain number; so many, every." This is a relative root preverb, and it has a special changed conjunct form whenever it is used in a conjunct (even one that would generally be a plain conjunct). That is <strong>endaso-</strong>. </p>

                        <p>So if we are saying "it is three o'clock" that is a an independent form. 
                        <br/><strong>Niso-diba'igane</strong>.</p> 

                        <p>If we want to say "at three o'clock" – that is a conjunct, because it's like saying "when it is three o'clock, I will do X." So we put this in the conjunct form – <strong>Niso-diba'iganeg</strong>. </p>

                        <p>So if we are talking about it being a certain time, but we're not saying the precise number we have to use the preverb <strong>daso-</strong> to make the verb <strong>daso-diba'igane</strong>. "It is a certain time." We also use this verb to ask what time it is. Since this is a question, it takes a changed conjunct form, <strong>endaso-diba'iganeg</strong>. The two changes that make it the changed conjunct are <strong>daso-</strong> → <strong>endaso-</strong>, and adding the conjunct <strong>-g</strong> ending. Combined with the question word <strong>Aaniin</strong> (how, what which, etc.) we get the whole sentence for "What time is it" – <strong>Aaniin endaso-diba'iganeg?</strong></p> 

                        <p>Just to make this more complicated, remember we mentioned that some speakers use the verb <strong>diba'iganed</strong> instead of <strong>diba-igane</strong>. In the conjunct form, <strong>diba'iganed</strong> turns to <strong>diba'iganek</strong>. This is a completely "regular" conjugation. VII verbs that end in <strong>-d</strong> have that <strong>-d</strong> change to <strong>-k</strong> in conjunct, as in the verb in our flashcards "<strong>minomaagwad→minomaagwak</strong>." As opposed to VII verbs ending in a vowel, which simply add <strong>-g</strong>, e.g. "<strong>michaa→michaad</strong>." So if you see or hear that <strong>-k</strong> ending in a sentence like "<strong>Aaniin endaso-diba'iganek?</strong>" that is what is going on there – this is simply "What time is it?" for a speaker who uses the verb <strong>diba'iganed</strong> instead of <strong>diba'igane</strong>." </p>

                        <h3 id='asking-why'>Asking why</h3>

                        <p>To ask why something happened, you can use the question words <strong>aaniin dash</strong>. Frequently, the thing that you are asking the reason for gets the <strong>onji-</strong> prefix (undergoing initial change to <strong>wenji-</strong>), similar to what we taught in the previous lesson about stating the reasons for things. </p>

                        <p><strong>Aaniin dash wenji-apiichi-babaamibatood?</strong>  
                        <br/>Why does he run so much? The preverb <strong>apiichi</strong> is used in various verbs to mean “so much, to such an extent.” </p>

                        <p>In this example, the use of a "why?" question calls for initial change, but the initial change occurs all the way on the initial <strong>onji-</strong> prefix. Let's look at other places where it could have occurred, just as a way to review initial changes. </p>

                        <p><strong>babaamibatood</strong> could undergo initial change and become <strong>bebaamibatood</strong>. But we have a prefix on it, <strong>apiichi</strong>, so that could absorb the initial change instead, giving us <strong>epiichi-babaamibatood</strong>. But we are still adding another prefix on top of that, <strong>onji-</strong>, so both the <strong>apiichi-</strong> and the <strong>babaamibatood</strong> stay unchanged, and the initial change is all the way at the very beginning of the word, manifesting as <strong>wenji-</strong>. </p>

                        <p>We showed you the chart of initial vowel changes in Lesson 8, but it wouldn’t hurt to have a reminder now. Since you’ve looked at more language in the meantime, it might start to look familiar from the examples that you’ve seen.</p>

                        <p><b>Initial vowel changes</b></p>

                        <table className='full-border'>
                            <tr>
                                <th>Plain</th>
                                <th>Changed</th>
                            </tr>
                            <tr>
                                <td>i</td>
                                <td>e</td>
                            </tr>
                            <tr>
                                <td>a</td>
                                <td>e</td>
                            </tr>
                            <tr>
                                <td>o</td>
                                <td>we</td>
                            </tr>
                            <tr>
                                <td>ii</td>
                                <td>aa</td>
                            </tr>
                            <tr>
                                <td>e</td>
                                <td>aye</td>
                            </tr>
                            <tr>
                                <td>oo</td>
                                <td>waa</td>
                            </tr>
                            <tr>
                                <td>aa</td>
                                <td>ayaa</td>
                            </tr>
                        </table>

                        <p><strong>Ganabaj</strong>
                        <br/>In the dialog, both speakers use the word <strong>ganabaj</strong>. We translated it as "I think" because that was the most natural way to express the meaning of those specific sentences in English, but sometimes it is translated with adverbs like apparently, evidently, probably, etc. It is important to realize that <strong>ganabaj</strong> is an adverb in Ojibwe. It doesn't literally have anything to do with the verb to think. </p>

                        <p>This is a good opportunity for us to give a few more examples to help you understand the concept of relative roots. To literally say "I think..." in Ojibwe, it's <strong>nindinendam</strong>. This is a VAI – dictionary form <strong>inendam</strong>, which may be defined as "s/he thinks a certain way, thinks a certain thing." It has the relative root <strong>in-</strong>, which is very similar (or perhaps just a certain form of) the relative root <strong>izhi-</strong>. So because it has a relative root, it must relate to another part of the sentence. Such as:</p>

                        <p><strong>Wii-kiimiwan, nindinendam.</strong> "I think it will rain."</p> 

                        <p>You wouldn't use this word to mean "I'm thinking" or "I'm considering," without specifying a specific thought for that verb to relate to. If you did want to say "I'm thinking" on it's own, you could say <strong>ninaagadawendam</strong>. This is based on the VAI verb <strong>naagadawendam</strong> – s/he thinks. This particular verb combines the final word part <strong>-end</strong> (which has to do with thinking, perceiving) with the initial word part <strong>naagadaw-</strong> which carries a meaning of "carefully." This verb does not require another part of the sentence to be present, because although it is an initial word part, it is not one of the small set of special initial word parts that are relative roots. Again, you can review the six relative roots along with their special initial change forms here: </p>

                        <p><a href='https://ojibwegrammar.langsci.wisc.edu/Grammar/InflMorphology/InitialChange.htm'>https://ojibwegrammar.langsci.wisc.edu/Grammar/InflMorphology/InitialChange.htm</a></p>

                        <p>This is also a good time to mention the resources available on the Ojibwe People's Dictionary. Let's look at the entry for the verb we just talked about: </p>

                        <p><a href='https://ojibwe.lib.umn.edu/main-entry/naagadawendam-vai2'>https://ojibwe.lib.umn.edu/main-entry/naagadawendam-vai2</a></p>

                        <p>You can see that the dictionary entry breaks the word down into its parts, and you can click on each part individually and see other words that contain it. This is a great rabbit hole to go down to help you learn lots of new words. Eventually you will know enough "word parts" that you can understand a new word that you've never seen before, since you recognize all its parts. </p>


                    </div>
                </div>
            </main>
        </>
    );
};

export default lesson19;