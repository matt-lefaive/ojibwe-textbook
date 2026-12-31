import React from 'react';
import Title from '../components/title';
import MultiPlayer from '../components/multi-player';
import Sidebar from '../components/sidebar';
import PageButtons from '../components/page-buttons';
import LessonCSS from '../components/lesson-css';

const lesson19 = () => {
    const sidebarLinks = [
        { href: null, title: 'Lesson 20'},
        { href: '20#plain-conjunct-vs-changed-conjunct', title: 'Plain conjunct vs. changed conjunct.'},
        { href: '20#vocab', title: 'Vocab'},
            { href: '20#words-for-smelling-good', title: 'Words for smelling good', nesting: 1 },
            { href: '20#more-animacy-nuances', title: 'More animacy nuances', nesting: 1}
    ];

    const themeColors = ['#1DDCF5', '#9EEDF7'];

    const pagination = {
        next: {
            href: "/lesson/21",
            text: "Lesson 21"
        },
        prev: {
            href: '/lesson/19',
            text: 'Lesson 19'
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
                        <Title lesson='20' text='VII Conjunct Positive' />

                        <h2 id='dialogue'>Dialogue</h2>
                        
                        <MultiPlayer 
                            srcs={['/assets/audio/Dialogue_20.mp3', '/assets/audio/Dialogue_20_Slow.mp3']}
                            titles={['Normal', 'Slow']}
                        />

                        <table className='dialogue-table'>
                            <tr>
                                <td>A: Wegonen menomaateg? </td>
                                <td>A: What smells good (cooking)? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Adiko-wiiyaas ninjiibaakwaadaan. Gibakade na? </td>
                                <td>B: I’m cooking caribou meat. Are you hungry? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Gaawiin mashi. Baanimaa dibikak, ninga-wiisin. </td>
                                <td>A: Not yet. I will eat tonight (lit. later when it's dark). </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaye nindinendam ji-nando-mawinzoyaan noongom. </td>
                                <td>B: I’m also thinking of going berry picking today? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Geget na? Miinan ina? Miskominag ina? </td>
                                <td>A: Really? Blueberries? Raspberries?</td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Miinan, ganabaj. </td>
                                <td>B: Blueberries, perhaps. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Onzaam wayiiba! Ashkiminagadoon geyaabi! Gidaa-bii’ akawe ajina. Apii aditeg nawaj wii-minopogwadoon. </td>
                                <td>A: It’s too early! They are still unripe! You should wait a little while first. When they are ripe, they will taste better. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Aaniin apii editeg? </td>
                                <td>B: When are they ripe? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Apii ojijiseg ningo-giizis, mii ji-aditeg. </td>
                                <td>A: After a month passes, they will be ripe. </td>
                            </tr>
                        </table>

                        <h2 id='vii-conjunct-neutral-positive'>VII Conjunct Neutral Positive</h2>

                        <p>We will now be teaching more conjunct forms. In this course we will use plain conjunct and changed conjunct forms interchangeably, whenever they are appropriate. Recall that they are exactly the same, except that in situations calling for a changed conjunct, the first vowel in the verb undergoes “initial change,” as detailed in lesson 8. </p>

                        <p>Note that this initial change can happen on one of the verb’s prefixes, leaving the verb’s stem unchanged. For example, we have: </p>

                        <p><strong>adite</strong> - it is ripe (VII Independent neutral positive, 3rd person singular)
                        <br/><strong>diteg</strong> – if/whethat it is ripe (Conjunct)
                        <br/>These forms are tn/he same in singular and plural (a feature of VII Conjunct), so they can also mean “if/when/that they (inan.) are ripe.” </p>

                        <p>now from the dialog, 
                        <br/><strong>Aaniin apii editeg</strong> - When are they ripe? A “when” question requires a changed conjunct form, so the first vowel undergoes the change <strong>a → e</strong>. 
                        But what if you wanted to specify that you’re talking about the future, like “when will they be ripe?” 
                        <br/>The independent form for “they will be ripe” would be <strong>wii-aditewan</strong>. The <strong>wii-</strong> prefix indicates future tense, and since we need to mark the plural of this VII verb (blueberries, <strong>miinan</strong>, being the subject), we add <strong>-wan</strong>. The conjunct form, “when they will be ripe” (not a question) would be <strong>wii-aditeg</strong>. Again, note that plural is not marked in the conjunct for VIIs, so this could also mean “when it will be ripe). </p>

                        <p>Now to turn it into a “when question,” we use the question phrase <strong>aaniin apii</strong>, and then it requires initial change. The prefix <strong>wii-</strong> can take that initial change, leaving the verb stem adite unchanged, so we get: </p>

                        <p><strong>Aaniin apii waa-aditeg? </strong></p>

                        <p>Now here we will show a full verb chart. </p>

                        <table className='full-border'>
                            <tr>
                                <td>0</td>
                                <td>michaa<span style={{color: 'pink'}}>g</span></td>
                                <td>if/when/that it is big</td>
                            </tr>
                            <tr>
                                <td>0'</td>
                                <td>michaa<span style={{color: 'pink'}}>nig</span></td>
                                <td>if/when/that it is big on h/</td>
                            </tr>
                            <tr>
                                <td>0p</td>
                                <td>michaa<span style={{color: 'pink'}}>g</span></td>
                                <td>if/when/that they (inan) are big</td>
                            </tr>
                            <tr>
                                <td>0p'</td>
                                <td>michaa<span style={{color: 'pink'}}>nig</span></td>
                                <td>if/when/that they (inan) are big on h/</td>
                            </tr>
                        </table>

                        <p>Pretty simple. A few things to keep in mind. </p>

                        <ol style={{marginLeft: '3em'}}>
                            <li>There is no distinction between singular and plural for VII verbs in the Conjunct. There is in the Independent forms that you already learned, but the distinction disappears in the Conjunct, making the memory burden a little smaller. </li>
                            <li style={{marginTop: '1em'}}>The obviative forms for VII verbs can be confusing, as the meaning of the obviative is a bit different than it is for VAI, VTA, and even VTI verbs. It’s discussed in lesson 9, but as a reminder, it has to do with a situation in which an inanimate object does something that affects a person, like “it’s big on him” or “it’s raining on him / for him / where he is.” </li>
                        </ol>

                        <h2 id='plain-conjunct-vs-changed-conjunct'>Plain conjunct vs. changed conjunct. </h2>

                        <p>Learning when to use plain vs. changed conjunct is a long process. There are many nuances, and we can’t teach them all in this short lesson. You will pick up the patterns with lots of exposure. </p>

                        <p>But there’s an interesting example in this dialog. We have 
                        <br/><strong>Apii editeg nawaj wii-minopogwadoon.</strong> When they are ripe, they will taste better. 
                        <br/>Normally, we have been teaching that “When X occurs” uses the plain conjunct. Since the verb “it is ripe” is <strong>adite</strong>, we were tempted here to say <strong>Apii aditeg</strong>. But our speaker explained that that usage sounds more like it’s about something that happens in one discrete moment - when he arrives, when the bell goes off, when the levee breaks, etc. But if we’re talking about something that is ongoing in time - When I was young, when we have world peace, when the fruit is ripe - it sounds better to use a changed conjunct, so we say <strong>apii editeg</strong>. This relates to a linguistic concept known as "completive aspect." There is a comprehensive paper available on this – "The Ojibwe changed conjunct verb as completive aspect" by Brendan Fairbanks, available on the internet. Even if you don't care about all the theoretical linguistics in there, it is worth skimming the paper to look at the various examples in it – several examples of plain conjunct being contrasted with changed conjunct. </p>

                        <p><b>NOTE: Dialect features. </b>
                        <br/>There is some dialectal variation in Ojibwe, even within the “Southwestern Ojibwe” dialect that we’re teaching in this course. In this course, we strive to make our material consistent with the dialect in Southern Minnesota (e.g. Mille Lacs Reservation, Bemidji), simply because that is the dialect that is the best documented in print and on the internet, so we are trying to match that so you can make the most of the other learning materials that you may find, such as the Oshkaabewis Native Journal and the Rosetta Stone course. However, it is not necessarily the dialect with the most remaining first-language speakers. Some speakers with whom we consulted are from more Northern regions, and some important differences came up when constructing this lesson’s dialog. </p>

                        <ol style={{marginLeft: '3em'}}>
                            <li>Plural ending in Conjunct. We have told you that singular and plural are the same in the Conjunct, so <strong>aditeg</strong> can mean “when it is ripe” or “when they are ripe.” Since we are talking in this lesson about berries, it has the plural meaning. But in Northern areas, they do use a plural ending for Conjuncts. “When they are ripe” would be <strong>aditegin</strong>. Simply adding a suffix <strong>-in</strong>. Our speaker for these lessons is from the North, and he would naturally use this ending. We had to beg and plead to get him to say it the Southern way. </li>
                            <li style={{marginTop: '1em'}}>Formation of changed conjuncts and participles. We are teaching that to make a changed conjunct, you take the plain conjunct and apply an initial vowel change. So we say <strong>Wegonen menomaateg?</strong>  What smells good (cooking)? The vowel changed applied to what otherwise would be the plain conjunct form <strong>minomaateg</strong>. But in the North they often do it a bit differently. Instead, they would usually add the prefix <strong>gaa-</strong>. So this sentence would be <strong>wegonen gaa-minomaateg?</strong> This kind of looks like a past-tense marker <strong>gii-</strong> that has undergone the initial vowel change, so you might think this is past tense, as in “What smelled good?” But it’s not. It’s a feature of the Northern dialect, using <strong>gaa-</strong> combined with a plain conjunct, instead of what we’re calling the changed conjunct. We’re not teaching that in this course formally, but it’s good to be aware of it. We can recommend Michael Migizi Sullivan's dissertation (and book) Relativization in Ojibwe for details about these dialect differences. The dissertation deals a lot with linguistic theory, but even if you don't care about that, you can skip the later chapters and get a lot of good information from the early chapters that describe the dialects. </li>
                        </ol>

                        <h2 id='vocab'>Vocab</h2>

                        <h3 id='words-for-smelling-good'>Words for smelling good</h3>
                        
                        <p>Let's explain a few subtleties about the word <strong>minomaate</strong> used in the dialog. 
                        <br/>The basic words for something smelling good are: 
                        <br/><strong>minomaagwad</strong> – VII, it smells good. 
                        <br/><strong>minomaagozi</strong> – VAI, s/he smells good. </p>

                        <p>But here we are talking specifically about something that is cooking, and Ojibwe has a more specific pair of verbs. 
                        <br/><strong>minomaate</strong> – VII, it smells good (cooking). 
                        <br/><strong>minomaaso</strong> – VAI, s/he smells good (cooking). </p>

                        <p>We translate VAIs with "s/he" but it can also mean "it" if it is referring to a noun that is animate in the language. Here, what is cooking is caribou meat – <strong>adiko-wiiyaas</strong>. The noun <strong>wiiyaas</strong> (meat) is inanimate, so to say it smells good cooking we would say <strong>minomaate</strong>. The first speaker who asks the question doesn't necessarily know what the answer would be, so he could have guessed something inanimate or animate and used either verb.</p> 

                        <p>Most names of kinds of fish are animate. So you could contrast:</p>

                        <p><strong>Minomaate i'iw wiiyaas!</strong> That meat (inanimate) smells good (cooking)!
                        <br/><strong>Minomaaso a'aw asaawe!</strong> That perch (animate) smells good (cooking)!</p>

                        <p><strong>Adiko-wiiyaas</strong> – the noun for caribou is <strong>adik</strong>. The <strong>-o-</strong> sound here is added for easier pronunciation. </p>

                        <h3 id='more-animacy-nouns'>More animacy nuances</h3>

                        <p><strong>Apii ojijiseg ningo-giizis.</strong> After a month passes. The verb <strong>ojijise</strong> is a VII verb referring to time passing, or a time coming. The plain conjunct 3<sup>rd</sup> person form is <strong>ojijiseg</strong>. What's a bit weird is that <strong>giizis</strong> is an animate noun, referring both to the moon and a month. Interestingly, many verbs ending in <strong>-se</strong> can be either VAI or VII. For example, if look up <strong>izhise</strong> in the OPD, it can be either VAI – it happens to h/, conjunct form <strong>izhised</strong>, or VII – it passes (as time), conjunct form <strong>izhiseg</strong>. So you might be tempted to use animate form <strong>ojijiised</strong> here to go with the animate noun <strong>giizis</strong>. But that isn't how people generally say it. It would sort of imply that you are talking literally about the moon, the big physical rock in the sky, rather than the more abstract concept of a month passing. Really what is passing here is time; the moon <strong>giizis</strong> is a metaphor for an amount of time. So the inanimate form <strong>ojijiseg</strong> sounds more correct here. </p>


                    </div>
                </div>
            </main>
        </>
    );
};

export default lesson19;