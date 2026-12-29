import React from 'react';
import Title from '../components/title';
import MultiPlayer from '../components/multi-player';
import Sidebar from '../components/sidebar';
import PageButtons from '../components/page-buttons';
import LessonCSS from '../components/lesson-css';

const lesson16 = () => {
    const sidebarLinks = [
        { href: null, title: 'Lesson 19'},
        { href: '19#dialogue', title: 'Dialogue'},
        { href: '19#the-x-forms-passive-voice', title: 'The X forms - passive voice'},
        { href: '19#inanimate-acting-on-anime', title: 'Inanimate acting on animate'},
        { href: '19#reflexive-forms', title: 'Reflexive forms'},
        { href: '19#other-notes', title: 'Other notes'},
        { href: '19#expressing-reasons-with-onji', title: 'Expressing reasons with onji'},
        { href: '19#passive-voice', title: 'Passive voice'}
    ];

    const themeColors = ['#DE29F2', '#E88AF2'];

    const pagination = {
        next: {
            href: "/lesson/20",
            text: "Lesson 20"
        },
        prev: {
            href: '/lesson/18',
            text: 'Lesson 18'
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
                        <Title lesson='18' text='VTA part 3' />

                        <h2 id='dialogue'>Dialogue</h2>
                        
                        <MultiPlayer 
                            srcs={['/assets/audio/Dialogue_19.mp3', '/assets/audio/Dialogue_19_Slow.mp3']}
                            titles={['Normal', 'Slow']}
                        />
 
                        <table className='dialogue-table'>
                            <tr>
                                <td>A: Nimaamaa, gizaagi’in! Gizaagi’ na? </td>
                                <td>A: Mama, I love you! Do you love me? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Mii go geget, nindaanise! Gizaagi’in niibowa!</td>
                                <td>B: Of course I love you daughter. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Nimaamaa, gizaagi’aa na ninday, Waawaate? </td>
                                <td>A: Mama, do you love my dog, Waawaate? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Enh, nizaagi’aa Waawaate. Misawaa go niibowa gii-ziigawidooned.</td>
                                <td>B: Yes, I love Waawaate. Although he does drool a lot. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Enh, geget sa! Niwiini’igon ozikowin endaso-giizhik. Gaye owiini’igon nisayenh. </td>
                                <td>A: Yes, really! His spit gets me dirty every day. It also gets my brother dirty. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gidebwe, apane ziigawidoone a’aw animosh. Nashke, bi-izhaa zhigwa! Geget sa minawaanigozi! “Gizaagi’ininim” ikido. Ooh, Waawaate, gaye niinawind gizaagi’igoo! </td>
                                <td>B: You're right, that dog is always drooling. Look, here he comes now! He is so happy! “I love you (pl)” he says!” Oooh Waawaate, we love you too!</td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Zaagi’aa Waawaate miziwe oodenaang. Memindage abinoojiinyan ozaagi’igoon Waawaate. </td>
                                <td>A: Waawaate is loved all over town!  Especially children (obv) love him. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Onzaam wawiyazhinaagozi! Miinawaa gizhewaadizi! </td>
                                <td>B: Because he’s so cute! And he’s kind! </td>
                            </tr>
                        </table>

                        <p>Today’s lesson will cover the remaining VTA forms that we haven’t gotten to yet.</p> 

                        <p>First, we have some special forms for verbs involving 2nd and 1st person, (you and I), with no third persons involved. </p>

                        <p>These include:</p> 

                        <table className='full-border fixed'>
                            <tr>
                                <td>1 → 2</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>in</span></td>
                                <td>I see you (sg.)</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>2 → 1</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}></span></td>
                                <td>you (sg.) see me</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>1 → 2p</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>ininim</span></td>
                                <td>I see you (pl.)</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>2p → 1</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>im</span></td>
                                <td>you (pl.) see me</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>2 → 1p</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>imin</span></td>
                                <td>you (sg.) see us (excl.)</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>2p → 1p</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>imin</span></td>
                                <td>you (pl.) see us (excl.)</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>1p → 2</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igoo</span></td>
                                <td>we (excl.) see you (sg.)</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>1p → 2p</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igoom</span></td>
                                <td>we (excl.) see you (pl.)</td>
                            </tr>
                        </table>

                        <p>Recall the “slots” scheme that we taught in the last lesson. </p>

                        <table className='verb-slots'>
                            <tr><td></td><td>Verb</td><td></td><td></td><td></td><td></td><td></td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>The meaning of these slots is: </p>

                        <p>1a = person ranking higher on the hierarchy
                        <br/>2a = “theme sign”
                        <br/>1b = plural (or obviative) of the higher ranking person
                        <br/>2b = plural (or obviative) of the lower ranking person</p>

                        <p>So, for combinations of person 1 and 2, you’ll note that slot 1a is always occupied by <strong>gi-</strong>. This makes sense, since person 2 outranks person 1 on the hierarchy, so <strong>gi-</strong> would always be used at the beginning here. Then we have two theme signs to consider for slot 2a. </p>

                        <p><strong>-in-</strong> Meaning 1→2, I act on you, e.g. I see you. 
                        <br/>and 
                        <br/>∅ - a fancy Greek symbol meaning “nothing, null.” That is to say, when the action is 2→1, the theme sign is null, that is, there is nothing at all occupying slot 2a. So applying these, we can easily generate: </p>

                        <p><strong>giwaabamin</strong> - I see you
                        <br/><strong>giwaabam</strong> - You see me. Note, this has no verb ending at all after the root <strong>waabam</strong>. </p>
                    
                        <p>Then we just have to worry about the plural markers in slot 1b (the higher ranking person, which will be 2nd person, “you”) and  2b (the lower ranking person, which will be 1st person, “I”).</p>
                    
                        <p><strong>giwaabamininim</strong> - I see you (pl). You can think of this as adding the theme sign <strong>-in-</strong> in slot 2a followed by a special plural ending <strong>-inim-</strong> referring to you (pl). going in slot 1b. You will note, these words literally get longer the more people are involved. </p>

                        <p><strong>giwaabamim</strong> - You (pl) see me. Here, slot 2a (theme sign) is ∅, nothing. Then we want to add in slot 1b the plural for the higher ranking person, 2nd person, and like in many verb forms (VAI etc), we have the ending <strong>-m</strong> to indicate the second person plural. But because we can’t pronounce <strong>*giwaabamm</strong>, we need to insert another vowel <strong>i</strong>, giving us <strong>giwaabamim</strong>.</p> 

                        <p><strong>giwaabamimin</strong> - You (sg) see us. Again, the 2nd person is acting on the 1st, so the action proceeds from the higher ranked to the lower ranked individual, so again we have the null theme sign ∅. Then we just have to fill slot 2b since the lower ranking person (1) is plural. You have seen the ending <strong>-min</strong> frequently referring to 1st person plural in other verb forms (VAI etc). Again, we can’t pronounce <strong>*giwaabammin</strong>, so we insert an <strong>-i-</strong> to get <strong>giwaabamimin</strong>. </p>

                        <p><strong>giwaabamimin</strong> - You (pl) see us. This is exactly the same form as the one above. When “we” (1p) and “you” (2) are involved in the action, then it doesn’t matter whether “you” is 2 or 2p, i.e. singular or plural, the form is the same. This is a peculiarity that you have to memorize. On the other hand, it means there is one less form to memorize! </p>

                        <p>And now the last two forms in this section are also peculiarities that need to be memorized. </p>

                        <p><strong>giwaabamigoo</strong> - We (excl). see you. This is actually exactly the same form as “someone sees you,” using the X person, also meaning “you are seen.” This is a special case. Whenever “we” are doing something to “you,” we use the X form. It may have its origins in politeness. We will teach you the X forms in the next lesson so you can see where this comes from. Note that for all forms involving We and You, the “we” is the exclusive we. It can’t be the inclusive we, because “you” is the other party involved in the action, and therefore can’t be included in “we.” </p>

                        <p><strong>giwaabamigoom</strong> - We (incl) see you (pl). Almost identical to the form above, but since we have 2nd person plural, we put the ending <strong>-m</strong> at the end. </p>

                        <h2 id='the-x-forms-passive-voice'>The X forms - passive voice.</h2>

                        <p>Now we will teach the so-called “X forms.” These are basically the closest equivalent to the passive voice construction in English, and they are used in cases where the doer of the action is unknown or unimportant. For example, if you said “My uncle was killed in World War II,” this sentence is all about your uncle. The random unknown enemy soldier who happened to fire the bullet that hit him is not a character in the story at all. So where we translate the first form below, <strong>niwaabamigoo</strong>, as “someone sees me,” you might prefer to think of the translation as “I am seen.” So why do we bother with this X nonsense at all? The reason is that when you are trying to remember the verb forms, it is convenient to think of this unknown doer, this “someone,” or “X,” as another one of the grammatical persons, along with 1<sup>st</sup> person <strong>niin</strong>, 2<sup>nd</sup> person <strong>giin</strong>, and third person <strong>wiin</strong>. It turns out that in our topicality hierarchy, this X person comes after 1 and 2, but before 3, and that helps explain why the forms look like they do. </p>
                    
                        <table className='full-border'>
                            <tr>
                                <td>X → 1</td>
                                <td><span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igoo</span></td>
                                <td>someone sees me</td>
                            </tr>
                            <tr>
                                <td>X → 2</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igoo</span></td>
                                <td>someone sees you (sg.)</td>
                            </tr>
                            <tr>
                                <td>X → 3</td>
                                <td><span style={{color: 'pink'}}></span>waabam<span style={{color: 'pink'}}>aa</span></td>
                                <td>someone sees him|her</td>
                            </tr>
                            <tr>
                                <td>X → 3'</td>
                                <td><span style={{color: 'pink'}}></span>waabam<span style={{color: 'pink'}}>aawan</span></td>
                                <td>someone sees the other (obv.)</td>
                            </tr>
                            <tr>
                                <td>X → 1p</td>
                                <td><span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igoomin</span></td>
                                <td>someone sees us (excl.)</td>
                            </tr>
                            <tr>
                                <td>X → 21</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igoomin</span></td>
                                <td>someone sees us (incl.)</td>
                            </tr>
                            <tr>
                                <td>X → 2p</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igoom</span></td>
                                <td>someone sees you (pl.)</td>
                            </tr>
                            <tr>
                                <td>X → 3p</td>
                                <td><span style={{color: 'pink'}}></span>waabam<span style={{color: 'pink'}}>aawag</span></td>
                                <td>someone sees them (anim.)</td>
                            </tr>
                            <tr>
                                <td>X → X</td>
                                <td><span style={{color: 'pink'}}></span>waabam<span style={{color: 'pink'}}>dizom</span></td>
                                <td>someone sees him|herself</td>
                            </tr>
                        </table>

                        <p>These forms also fit neatly into our scheme: </p>

                        <table className='verb-slots'>
                            <tr><td></td><td>Verb</td><td></td><td></td><td></td><td></td><td></td></tr>
                            <tr><td>&nbsp;────&nbsp;</td><td></td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td><td>&nbsp;────&nbsp;</td></tr>
                            <tr><td>1a</td><td></td><td>2a</td><td>1b</td><td>2b</td></tr>
                        </table>

                        <p>Recall the topicality hierarchy: </p>

                        <p>2 &gt; 1 &gt; X &gt; 3 &gt; 3’ &gt; 0 </p>

                        <p>You can think of X as having a null prefix, so when X is acting on 3, there is nothing in slot 1a. </p>

                        <p>When X is interacting with 2, then 2 is the higher ranked individual, and we’ll have <strong>gi-</strong> in slot 1a. </p>

                        <p>When X is interacting with 1, then 1 is the higher ranked individual, and we’ll have <strong>ni-</strong> in slot 1a.</p>

                        <p>When X is acting on 2 or 1, this is “inverse” regarding the hierarchy (lower acting on higher), and we would therefore have the inverse theme sign <strong>-ig-</strong>, but when X is involved, this becomes <strong>-igoo-</strong> instead. </p>
 
                        <p>When X is acting on 3, then we have the direct order (higher acting on lower), so we get the standard direct theme sign <strong>-aa-</strong>. </p>

                        <p>Beyond that, we have endings that you have seen before marking plural and obviative. <strong>-min-</strong> for “we” (excl or incl), <strong>-wag</strong> for “them,” <strong>-wan</strong> for an obviative, <strong>-m</strong> for 2p. So with all these pieces in place, you can logically derive all of the above forms. </p>

                        <h2 id='inanimate-acting-on-animate'>Inanimate acting on animate</h2>
                        
                        <p>These forms aren’t super common, as they refer to to an inanimate actor acting on an animate thing, but they do come up sometimes. Like if you wanted to say “The arrow hit me.” Arrow is an inanimate noun, <strong>bikwak</strong>. To hit someone is the VTA <strong>bakite’</strong>. So the translation would be: <strong>ningii-bakite’igon i’iw bikwak</strong>. You can also note the demonstrative pronoun <strong>i’iw</strong> (that) in this sentence. Without it, if you just said <strong>ningii-bakite’igon bikwak</strong>, that would be more like “An arrow hit me.” Ojibwe doesn’t have a definite article “the” like English, but sometimes these demonstrative pronouns play a similar role. On to the forms: </p>

                        <table className='full-border'>
                            <tr>
                                <td>0 → 1</td>
                                <td><span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igon</span></td>
                                <td>it (inan.) sees me</td>
                            </tr>
                            <tr>
                                <td>0 → 2</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igon</span></td>
                                <td>it (inan.) sees you (sg.)</td>
                            </tr>
                            <tr>
                                <td>0 → 3</td>
                                <td><span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igon</span></td>
                                <td>it (inan.) sees him|her</td>
                            </tr>
                            <tr>
                                <td>0 → 3'</td>
                                <td><span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igonini</span></td>
                                <td>it (inan.) sees the other (obv.)</td>
                            </tr>
                            <tr>
                                <td>0 → 1p</td>
                                <td><span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igomin</span></td>
                                <td>it (inan.) sees us (excl.)</td>
                            </tr>
                            <tr>
                                <td>0 → 21</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igmonin</span></td>
                                <td>it (inan.) sees us (incl.)</td>
                            </tr>
                            <tr>
                                <td>0 → 2p</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igonaawaaa</span></td>
                                <td>it (inan.) sees you (pl.)</td>
                            </tr>
                            <tr>
                                <td>0 → 3p</td>
                                <td><span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igonaawaa</span></td>
                                <td>it (inan.) sees them (anim.)</td>
                            </tr>
                        </table>

                        <table className='full-border'>
                            <tr>
                                <td>0p → 1</td>
                                <td><span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igonan</span></td>
                                <td>they (inan.) sees me</td>
                            </tr>
                            <tr>
                                <td>0p → 2</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igonan</span></td>
                                <td>they (inan.) sees you (sg.)</td>
                            </tr>
                            <tr>
                                <td>0p → 3</td>
                                <td><span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igonan</span></td>
                                <td>they (inan.) sees him|her</td>
                            </tr>
                            <tr>
                                <td>0p → 3'</td>
                                <td><span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igonini</span></td>
                                <td>they (inan.) sees the other (obv.)</td>
                            </tr>
                            <tr>
                                <td>0p → 1p</td>
                                <td><span style={{color: 'pink'}}>ni</span>waabam<span style={{color: 'pink'}}>igomin</span></td>
                                <td>they (inan.) sees us (excl.)</td>
                            </tr>
                            <tr>
                                <td>0p → 21</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igmonin</span></td>
                                <td>they (inan.) sees us (incl.)</td>
                            </tr>
                            <tr>
                                <td>0p → 2p</td>
                                <td><span style={{color: 'pink'}}>gi</span>waabam<span style={{color: 'pink'}}>igonaawaan</span></td>
                                <td>they (inan.) sees you (pl.)</td>
                            </tr>
                            <tr>
                                <td>0p → 3p</td>
                                <td><span style={{color: 'pink'}}>o</span>waabam<span style={{color: 'pink'}}>igonaawaan</span></td>
                                <td>they (inan.) sees them (anim.)</td>
                            </tr>
                        </table>

                        <p>Since 0 (inanimate) is ranked at the bottom of the hierarchy, all of these forms are “inverse,” so it’s not surprising that they all contain a form of the inverse theme sign  <strong>-ig-</strong>. In these forms, it shows up as <strong>-igo-</strong> or <strong>-igon</strong>. Since all other persons outrank 0, they get their corresponding prefix in slot 1a:  <strong>gi-</strong>, <strong>ni-</strong>, or <strong>o-</strong>. Since 0 is the lower ranked “person,” if it is plural (they inan), then we get an inanimate plural marker <strong>-n</strong> or <strong>-an</strong> (if we need another vowel) added at the end in slot 2b. And if the person being acted on is plural, that the higher ranked person, so the plural marker goes in slot 2a, and it can be <strong>-ini</strong> (obv), <strong>-min</strong> (1p or 21), or <strong>-aawaa</strong> (2p or 3p). </p>

                        <p>If this seems like a lot to take in, remember that the best way to learn all these forms is to memorize them with flashcards. But there is some underlying logic to the system. You won’t be able to absorb all the logic all at once, but hopefully the combination of drilling the flashcards and occasionally referring to these notes to get the logic will result in an effective way to learn it. The logic makes the flashcards easy to remember, and the flashcards make the logic easier to grasp. It’s a 2-way street. </p>

                        <p>You’ll note that 0’ (inanimate obviative) does not show up in our VTA verb charts at all. It’s really only a thing for VII verbs, and the use of VII obviative inflection has sort of a special meaning, involving or affecting an animate thing or person, as explained in detail lesson 9. So you won’t have to worry about 0’ when it comes to VTAs, which is good because they are already complicated enough! </p>

                        <h2 id='reflexive-forms'>Reflexive forms</h2>

                        <p>Finally, we have the forms in which a person acts on themself. </p>

                        <table className='full-border fixed'>
                            <tr>
                                <td>1 → 1</td>
                                <td><span style={{color: 'pink'}}>ni</span>waaban<span style={{color: 'pink'}}>diz_</span></td>
                                <td>I see myself</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>2 → 2</td>
                                <td><span style={{color: 'pink'}}>gi</span>waaban<span style={{color: 'pink'}}>diz_</span></td>
                                <td>you (sg.) see yourself</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>3 → 3</td>
                                <td><span style={{color: 'pink'}}></span>waaban<span style={{color: 'pink'}}>dizo</span></td>
                                <td>s|he sees himself|herself</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>1p → 1p</td>
                                <td><span style={{color: 'pink'}}>ni</span>waaban<span style={{color: 'pink'}}>dizomin</span></td>
                                <td>we (excl.) see ourselves (excl.)</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>2p → 2p</td>
                                <td><span style={{color: 'pink'}}>gi</span>waaban<span style={{color: 'pink'}}>dizom</span></td>
                                <td>you (pl.) see yourselves (pl.)</td>
                            </tr>
                        </table>

                        <table className='full-border fixed'>
                            <tr>
                                <td>3p → 3p</td>
                                <td><span style={{color: 'pink'}}></span>waaban<span style={{color: 'pink'}}>dizowagß</span></td>
                                <td>they (anim.) see themselves (anim.)</td>
                            </tr>
                        </table>

                        <p>Technically speaking, these forms are actually VAI verbs, not VTA. They only involve a single person. For convenience, we include them on the VTA chart, since if you are looking up 1→2 and 1→3, you may as well have 1→1 there on your chart too, but indeed they are VAIs, and their conjugation should be familiar to you since we have already studied VAIs. </p>

                        <p>The prefix in 1a for 3rd person is null, there is a theme sign in 2a <strong>-dizo</strong>. For the singular 1 and 2 forms, the final vowel <strong>-o</strong> disappears (<strong>niwaabandiz</strong>), but it doesn’t disappear for 3rd person. And the plural endings are also exactly the same ones used in VAI conjugations. </p>

                        <p>And that’s it! We have now been through the complete logic for all 70 lines of the VTA verb chart. This will all make sense once you drill those forms with the spaced repetition software for a few weeks! </p>

                        <h2 id='other-notes'>Other notes</h2>

                        <p><strong>Gizaagi' ina?</strong> Do you love me? You might be wondering about <strong>ina</strong> vs. <strong>na</strong> for the question particle. In typical speech, as it is said quickly, you can hardly hear the difference, but officially we are teaching that ina occurs after a consonant and <strong>na</strong> after a vowel. So here we use <strong>ina</strong>. This is because the "glottal stop" sound at the end of <strong>gizaagi'</strong>, written with the apostrophe <strong>'</strong> is technically a consonant in Ojibwe, occuring after the vowel <strong>-i</strong>. </p>

                        <p><strong>oodenaang</strong> – In town. This comes from the inanimate noun <strong>oodena</strong>. Just note that when you use the locative suffix to indicate "in town, in the town" the final <strong>-a</strong> gets lengthened into <strong>-aa</strong>. Is this a general rule for locative suffixes on nouns ending in <strong>-a</strong>? It's hard to say, since there aren't many nouns like that, but we can think of at least one more example. <strong>miikana</strong> – road. <strong>miikanaang</strong> – on the road, or in the road.  </p>

                        <p><strong>Gidebwe</strong> - You are right, OR more literally “you speak the truth.” This is a common way to express agreement in Ojibwe, just like you might say “right” or “that’s true” in English.  </p>

                         <p><strong>Gizaagi' ina</strong> Do you love me? You might be wondering about <strong>ina</strong> vs. <strong>na</strong> for the question particle. In typical speech, as it is said quickly, you can hardly hear the difference, but officially we are teaching that <strong>ina</strong> occurs after a consonant and <strong>na</strong> after a vowel. So here we use <strong>ina</strong>. This is because the "glottal stop" sound at the end of <strong>gizaagi'</strong>, written with the apostrophe <strong>'</strong> is technically a consonant in Ojibwe, occuring after the vowel <strong>-i</strong>.</p> 

                        <p><strong>oodenaang</strong> – In town. This comes from the inanimate noun <strong>oodena</strong>. Just note that when you use the locative suffix to indicate "in town, in the town" the final <strong>-a</strong> gets lengthened into <strong>-aa</strong>. Is this a general rule for locative suffixes on nouns ending in <strong>-a</strong>? It's hard to say, since there aren't many nouns like that, but we can think of at least one more example. <strong>miikana</strong> – road. <strong>miikanaang</strong> – on the road, or in the road.  </p>

                        <p><strong>Gidebwe</strong> - You are right, OR more literally “you speak the truth.” This is a common way to express agreement in Ojibwe, just like you might say “right” or “that’s true” in English.  </p>

                        <p><strong>Onzaam wawiyazhinaagozi</strong>
                        <br/>The word <strong>onzaam</strong> is interesting - it has two definitions in OPD. 
                        <ol>
                            <li>too, too much, excessively</li>
                            <li>because (of an excess or an extreme condition or event)</li>
                        </ol>
                        <br/>So literally translated here, this sentence could simply mean “He’s too cute!” 
                        <br/>But it has a bit of a meaning of “because” to it - implying that the reason why everyone likes Waawaate is that he’s so cute. But it’s specifically used when the reason for something happening is that something else is excessive, as in “too cute.” So we’ve translated it here as “Because he’s so cute.” </p>

                        <h2 id='expressing-reasons-with-onji'>Expressing reasons with onji- </h2>

                        <p>It’s hard to translate “because” in Ojibwe. In English, we have the pattern: </p>

                        <p>because [CAUSE], [EFFECT]
                        <br/>E.g. Because I was tired, I took a nap. 
                        <br/>So we use the word “because” to mark the cause, and then say the effect in a plain way. 
                        <br/>Alternatively, we can use the word “so” to mark the effect instead of the cause. 
                        <br/>[CAUSE so EFFECT]
                        <br/>E.g I was tired, so I took a nap. . 
                        <br/>In Ojibwe, it is much more common to do it this second way, using the relative root <strong>onji-</strong> (or <strong>wenji-</strong> if initial change is involved). You can think of it as meaning “that’s why…” or “so…”
                        <br/>It is usually used in a changed conjunct form. For example, <strong>Niminwendam, wenji-zhoomiingweniyaan</strong>. I’m happy, so I’m smiling OR I’m happy; that’s why I’m smiling. But this would also be the most natural way to say “I’m smiling because I’m happy.” </p>

                        <p>To use it in the past tense, we can add <strong>gii-</strong>, but because it’s a changed conjunct form, the initial vowel change must be applied, and it affects the prefix <strong>gii-</strong> turning it into <strong>gaa-</strong>, and leaves <strong>onji-</strong> unchanged, instead of changing it to <strong>wenji-</strong>. For example, we would say <strong>Ningii-minwendam gaa-onji-zhoomiingweniyaan</strong>: I smiled because I was happy. </p>

                        <h2 id='passive-voice'>Passive voice</h2>

                        <p>The dialog contains the phrase <strong>Zaagi’aa Waawaate</strong>. This is the X→3 form. The most natural translation is “S/he is loved,” emphasizing the person who is being loved and not specifying who is doing the loving. As explained above, on our verb charts we’ve gone with the translation “someone loves h/.” This is because thinking of the unknown actor (X, or someone) as another “person” or “pronoun” helps with remembering the verb forms, because X has a clear place in the topicality hierarchy. But really it is much closer to the passive voice in English in its meaning. </p>

                        <p>This is one way to express the passive voice in Ojibwe. There are other ways too. Another option is to use a VAI verb that is made of the basic root plus a final word part that makes it passive. For example, </p>

                        <p><strong>zaagichigaazo</strong> - S/he is loved. This is made of the root <strong>zaagit</strong>, which appears in VTI <strong>zaagitoon</strong> “love it,” and in a shorter form with VTA <strong>zaagi’</strong> - love h/. (See the next paragraph for more explanation about the <strong>t</strong> part). This is combined with the final <strong>-gaazo</strong> which turns a verb into a VAI with a passive meaning, translated in OPD as “h/ or it (animate) undergoes action (by someone).” There is also a form for inanimate objects, <strong>-gaade</strong>, as in <strong>zaagichigaade</strong> - it is loved. You may ask, why does the <strong>t</strong> in <strong>zaagit</strong> turn into <strong>ch</strong>? It’s simply a phonetic change - <strong>iti</strong> doesn’t sound good on the Ojibwe tongue, so it changes to <strong>ch</strong>. Similarly, <strong>d</strong> often changes to <strong>j</strong> in the same context. In linguistic terms, a stop sound turns into an affricate sound, so it’s called affrication. It happens in English too, as in the classic situation where “Did you eat yet” comes out as “Joo eat yet?” And “would you?” becomes “wouldja?”</p>

                        <p>Incidentally, the root <strong>zaagit</strong> can be thought of as decomposable into <strong>zaagi + t</strong> – see the OPD entries for <strong>zaagichigaazo</strong> and <strong>zaagitoon</strong> for a breakdown. The word part <strong>-t</strong> is translated there as "cause it to be or to act; make it." This is such a general meaning that it occurs on many many VTI verbs that end in <strong>-toon</strong>, so many people just think of <strong>-toon</strong> as part of the ending for VTI verbs. </p>

                        <p>You may also come across a different form of this verb where the <strong>t</strong> is replaced altogether by a glottal stop – <strong>zaagi'igaazo</strong>. Our speaker said that both forms <strong>zaagi'igaazo</strong> and <strong>zaagichigaazo</strong> sounded OK to him and mean the same thing. </p>

                    </div>
                </div>
            </main>
        </>
    );
};

export default lesson16;