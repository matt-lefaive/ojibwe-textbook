import React from 'react';
import Title from '../components/title';
import MultiPlayer from '../components/multi-player';
import Sidebar from '../components/sidebar';
import PageButtons from '../components/page-buttons';
import LessonCSS from '../components/lesson-css';

const lesson15 = () => {
    const sidebarLinks = [
        { href: null, title: 'Lesson 15'},
        { href: '15#dialogue', title: 'Dialogue'},
        { href: '15#vai-independent-neutral-negative', title: 'VAI Independent Neutral Negative.'},
            { href: '15#izhaa', title: 'izhaa', nesting: 1},
            { href: '15#dagoshin', title: 'dagoshin', nesting: 1},
            { href: '15#anwebi', title: 'anwebi', nesting: 1},
        { href: '15#powwows-and-joint-reciprocal-action', title: 'Powwows and joint/reciprocal action'},
        { href: '15#conjunct-forms', title: 'Conjunct forms'},
        { href: '15#vocab', title: 'Vocab'},
        { href: '15#days-of-the-week', title: 'Days of the week'},
        { href: '15#liquid-verbs', title: 'Liquid verbs'}
    ];

    const themeColors = ['#F71B1B', '#F57F7F'];

    const pagination = {
        next: {
            href: "/lesson/16",
            text: "Lesson 16"
        },
        prev: {
            href: '/lesson/14',
            text: 'Lesson 14'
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
                        <Title lesson='15' text='*****TITLE*****' />

                        <h2 id='dialogue'>Dialogue</h2>
                        
                        <MultiPlayer 
                            srcs={['/assets/audio/Dialogue_15.mp3', '/assets/audio/Dialogue_15_Slow.mp3']}
                            titles={['Normal', 'Slow']}
                        />

                        <table className='dialogue-table'>
                            <tr>
                                <td>A: Da-jiikakamigad i’iw niimi’idiwin! Giga-ganawaabandaan ina biindigeshimong? </td>
                                <td>A: This pow-wow will be a great time! Will you watch the Grand Entry? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Naano-giizhigak da-biindegeshimowag. Gaawiin wayiiba ninga-dagoshinziimin, baamaa dash ishkwaaj-anokii-giizhigak niimi'idiwining ninga-dagoshinimin.</td>
                                <td>B: The Grand Entry is on Friday. We won't arrive early (enough), but we will arrive at the pow-wow (later) on Saturday. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Niimi'idiwining ina giga-gabesh? </td>
                                <td>A: Will you camp at the powwow? </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin iwidi niwii-gabeshisiimin. Niwii-izhaamin dash baanimaa ishkwaaj-anokii-giizhigak niwii-pi-giiwemin.</td>
                                <td>B: No we won’t camp there. We will go there and come back home on Saturday. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Da-biichaa-gigiizhigad! </td>
                                <td>A: You will have a long day! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Enya’ akawe inga-anweshinimin ajina dagozhinaang</td>
                                <td>B: Yes. We’ll have to rest a while first when we arrive. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Gaawiin niinawind! Niwii-niimimin! Gaawiinniwii-anweshinziimin! </td>
                                <td>A: Not us! We want to dance! We don’t want to rest! </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin ina giga-ayekozisiim? </td>
                                <td>B: Won’t you (pl) be tired?</td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Maagizhaa. Makade-mashkikiwaaboo niwii-minikwen. </td>
                                <td>A: Probably. I’ll drink some coffee. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Gaawiin niminikwesiin makade-mashkikiwaaboo. Onzaam wiisagaagamin.</td>
                                <td>B: I don’t drink coffee. It’s too bitter. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Gidaa-dagonaan ziinzibaakwad indawaaj. </td>
                                <td>A: You should put sugar in it then. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Onzaam wiishkobaagamin i’iw. </td>
                                <td>B: That’s too sweet. </td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>A: Gaawiin aapiji  wiishkobaagaminzinoon giishpin dagonaman bangii ziinzibaakwad.</td>
                                <td>A: It’s not very sweet if you put (just) a little sugar in it.</td>
                            </tr>
                            <tr><td>&nbsp;</td><td></td></tr>
                            <tr>
                                <td>B: Onzaam zanagad! Gaawiiin niwii-pabaamendanziin! </td>
                                <td>B: That’s too difficult! I don’t want to bother with it! </td>
                            </tr>
                        </table>

                        <h2 id='vai-independent-neutral-negative'>VAI Independent Neutral Negative.</h2> 

                        <p>Today’s lesson focuses on using VAI verbs in the negative. If you know your VAI positive endings, it is not too difficult to convert them to the negative. It is mostly a matter of sticking in a <strong>sii-</strong> or a <strong>zii-</strong> after the verb stem.</p>

                        <h3 id='izhaa'><strong>izhaa</strong></h3>

                        <table className='full-border'>
                            <tr>
                                <th>subject</th>
                                <th>verb</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>gaawiin nindizhaasiin</td>
                                <td>I don’t go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>gaawiin gidizhaasiin</td>
                                <td>You don’t go (somewhere). </td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>gaawiin izhaasiin</td>
                                <td>S/he doesn’t go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>3'</td>
                                <td>gaawiin izhaasiiwan</td>
                                <td>The other doesn’t go (somewhere). </td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>gaawiiin nindizhaasiimin</td>
                                <td>We (excl.) don’t go (somewhere). </td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>gaawiin gidizhaasiimin</td>
                                <td>We (incl.) don’t go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>gaawiin gidizhaasiim</td>
                                <td>You (pl.) don’t go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>gaawiin izhaasiiwag</td>
                                <td>They (anim.) don’t go (somewhere).</td>
                            </tr>
                            <tr>
                                <td>X</td>
                                <td>gaawiin izhaasiim</td>
                                <td>Someone doesn’t go (somewhere).</td>
                            </tr>
                        </table>

                        <h3 id='dagoshin'><strong>dagoshin</strong></h3>

                        <table className='full-border'>
                            <tr>
                                <th>subject</th>
                                <th>verb</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>gaawiin nindagoshinziin</td>
                                <td>I don’t arrive.</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>gaawiin gidagoshinziin</td>
                                <td>You don’t arrive. </td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>gaawiin dagoshinziin</td>
                                <td>S/he doesn’t arrive.</td>
                            </tr>
                            <tr>
                                <td>3'</td>
                                <td>gaawiin dagoshinziiwan</td>
                                <td>The other doesn’t arrive. </td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>gaawiin nindagoshinziimin</td>
                                <td>We (excl.) don’t arrive. </td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>gaawiin gidagoshinziimin</td>
                                <td>We (incl.) don’t arrive. </td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>gaawiin gidagoshinziim</td>
                                <td>You (pl.) don’t arrive.</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>gaawiin dagoshinziiwag</td>
                                <td>They (anim.) don’t arrive.</td>
                            </tr>
                            <tr>
                                <td>X</td>
                                <td>gaawiin dagoshinziim</td>
                                <td>Someone doesn’t arrive.</td>
                            </tr>
                        </table>

                        <p>For verb stems ending in <strong>-n</strong>, the ending includes <strong>zii-</strong> instead of <strong>-sii</strong>. This is very similar to the rule for VII verbs. </p>

                        <h3 id="anwebi"><strong>anwebi</strong></h3>

                        <table className='full-border'>
                            <tr>
                                <th>subject</th>
                                <th>verb</th>
                                <th>translation</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>gaawiin nindanwebisiin</td>
                                <td>I don’t sit resting.</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>gaawiin gidanwebisiin</td>
                                <td>You don’t sit resting. </td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>gaawiin anwebisiin</td>
                                <td>S/he doesn’t sit resting.</td>
                            </tr>
                            <tr>
                                <td>3'</td>
                                <td>gaawiin anwebisiiwan</td>
                                <td>The other doesn’t sit resting. </td>
                            </tr>
                            <tr>
                                <td>1p</td>
                                <td>gaawiin nindanwebisiimin</td>
                                <td>We (excl.) don’t sit resting. </td>
                            </tr>
                            <tr>
                                <td>21</td>
                                <td>gaawiin gidanwebisiimin</td>
                                <td>We (incl.) don’t sit resting. </td>
                            </tr>
                            <tr>
                                <td>2p</td>
                                <td>gaawiin gidanwebisiim</td>
                                <td>You (pl.) don’t sit resting.</td>
                            </tr>
                            <tr>
                                <td>3p</td>
                                <td>gaawiin anwebisiiwag</td>
                                <td>They (anim.) don’t sit resting.</td>
                            </tr>
                            <tr>
                                <td>X</td>
                                <td>gaawiin anwebisiim</td>
                                <td>Someone doesn’t sit resting.</td>
                            </tr>
                        </table>

                        <p>In the positive form, <strong>anwebi</strong> was a bit special due to the rule about short vowels disappearing at the end in 1st and 2nd person (e.g. <strong>gidanweb</strong>), but there isn’t much special about it at all in the negative form, and that final <strong>-i</strong> is back in all the forms. </p>
                    
                        <h2 id='powwows-and-joint-reciprocal-action'>Powwows and joint/reciprocal action</h2>

                        <p>In the dialog we refer to a pow-wow as <strong>niimi’idiwin</strong>. You may also come across the word <strong>niimi'iding</strong>. Both of these are derived from a simple verb, <strong>niimi</strong> – s/he dances. The verb in this case is <strong>niimi</strong> - s/he dances. To make a noun meaning “a dance” or a “a powwow,” we have some additional endings tacked onto that verb. First, there is the ending <strong>-idi-</strong> (or sometimes just <strong>-di-</strong>). In verbs, this almost always occurs in the plural, because it refers to two or more people doing something together, or doing something <i>to each other</i>. Because it refers to two people doing something to each other, linguists call it a “reciprocal form.” Thus, it is used only with VTA verbs, since those are the verbs that are used to say that someone is doing something to someone else. The verb charts for VTA verbs are the largest ones in the language, so we haven’t quite delved into all those forms yet, but we will soon. However, you did get an introduction back in lesson 7. </p>

                        <p>Let’s look at a few VTA forms now and see how the special reciprocal form (which isn’t part of the usual verb chart) fits in. </p>

                        <p><strong>zagininjiin</strong> – Shake hands with h/! (imperative form, which is the citation form). 
                            <br/><strong>ozagininjiinaan</strong> – S/he shakes hands with the other. 
                            <br/><strong>ozagininjiinigoon</strong> – The other shakes hands with h/. 
                            <br/><strong>ozagininjiinaawaan</strong> – They (anim.) shake hands with the other. 
                            <br/><strong>ozagininjiinigowaan</strong> – The other shakes hands with them (anim.).
                        </p>

                        <p>So those are four VTA verb forms expressing various combinations of a singular and plural 3rd person, and a fourth person, for whom singular/plural is not distinguished (in this dialect). But it still doesn’t give us a way to say “They shake hands with each other.” That’s where the reciprocal comes in. </p>

                        <p><strong>zagininjiinidiwag</strong> – They shake hands with each other.</p> 

                        <p>We started with this word <strong>zagininjiin</strong> because our usual VTA example word, <strong>waabam</strong> – see h/, ends up being a little unusual in the reciprocal form. Let’s see all the same versions of that verb. </p>

                        <p><strong>waabam</strong> - See h/! (imperative form, which is the citation form). 
                            <br/><strong>owaabamaan</strong> - s/he sees the other. 
                            <br/><strong>owaabamigoon</strong> - The other sees h/. 
                            <br/><strong>owaabamaawaan</strong> - They (anim.) see the other. 
                            <br/><strong>owaabamigowaan</strong> - The other sees them (anim.). 
                        </p>

                        <p>But then with the <strong>-idi- / -di</strong> ending, the final consonant <strong>-m</strong> turns into an <strong>-n</strong>, and the <strong>-i-</strong> vowel disappears, so we end up with </p> 

                        <p><strong>waabandiwag</strong> - They see each other. </p>

                        <p>Anyway, once we add the <strong>-idi-</strong> or <strong>-di-</strong> ending, this is no longer a VTA verb. It has turned into a VAI. It has a subject (they anim.) but no object. It is just a word that refers to people seeing each other. This is a general theme with Ojibwe verbs. There is more to them than just conjugating them for person and number. You can also add endings that change them into a different kind of verb, and that that new verb can also be conjugated. In this case, there aren’t other conjugations to worry about; it pretty much always is used as a 3rd person plural. In theory, you can imagine a non-plural form like <strong>*waabandi</strong> - which could mean something like “s/he sees (reciprocally),” but it doesn’t make any sense without another person involved, and it doesn’t occur. However, a verb ending in <strong>-idi-</strong> without the plural marker <strong>-wag</strong> can still be used to form a noun from. </p>

                        <p><strong>Niimi’idiwin</strong> - a dance. Here we add the ending <strong>-win</strong>, which changes a verb into a noun. It’s kind of like several endings that happen in English: enjoy → enjoyment, decide → decision, persist → persistance. So this word is essentially something like “dancing together.” </p>

                        <p>Another way to express it, as we saw earlier, is <strong>niimi’iding</strong>. This uses a actually a conjunct verb form, meaning something like “when there is reciprocal dancing” or “when someone dances (reciprocally). This uses the “X form” for VTAs, where no specific subject is given; kind of like a passive voice construction. This explanation won’t make sense to you until we teach you more about VTAs, which is coming in lessons 17-19. Once you have been through those, <strong>niimi’iding</strong> will make more sense.</p> 
 
                        <p>You’ll note that <strong>niimi</strong> is not a VTA; it is just a VAI - “s/he dances.” But we told you that reciprocals are formed from VTAs. Well, strictly speaking, <strong>niimi’iding</strong> is not formed from the verb <strong>niimi</strong>, but rather from the verb <strong>niimi’</strong>. That apostrophe at the end refers to the glottal stop sound – a little catch in your throat at the end of the word. This verb <strong>niimi’</strong> is a VTA meaning “make h/ dance.” The <strong>’</strong> ending is referred to as a “causative” marker – it turns a VAI into a VTA, meaning to make someone else do the action. So while we normally translate <strong>niimi’idiwag</strong> as “they dance together,” really the exact literal meaning is something like “they make each other dance.” </p>

                        <h2 id='conjunct-forms'>Conjunct forms</h2>

                        <p>We snuck in a few more conjunct forms in this dialog. It’s hard to speak the language without them so we’ll be using them more and more, and eventually (we promise) we’ll start giving you full verb charts for them to memorize. </p>

                        <p><strong>dagoshinaang</strong> - if/when/that we (excl.) arrive. In the dialog, it’s used in the sense of “when we arrive.” The speaker also included the word <strong>apii</strong> which means “when,” but it still would have meant the same thing if that word had been omitted. In fact, it has been noted that <strong>apii</strong> tends to be overused by English speaking Ojibwe learners – just using the conjunct form in a sentence like this is enough. </p>

                        <p><strong>dagonaman</strong> - if/when/that you add it in (something). Here, used to say “if you put sugar in it.” Again, in that sentence we included another word to make the meaning crystal clear. <strong>Giishpin</strong> means “if,” and is used almost exactly like “if” is used in English. However, the verb that follows <strong>giishpin</strong> is usually in plain conjunct form. </p>

                        <p>So with these two examples, you’ve seen the plain conjunct used with meanings of both “when” and “if” with accompanying words that reinforce that meaning. However, you can also use a plain conjunct without such a word, and it still has a meaning of “if” or “when” - you’ll have to use context to know exactly how it is meant. </p>

                        <p>You’ll note another use of the Conjunct when the speakers are talking about days of the week. We have: </p>

                        <p><strong>Nitam-anokii-giizhigak da-biindegeshimowag. </strong></p>

                        <p>The “Grand Entry” is the traditional opening event of a Pow-wow where all the dancers come into the main arena in their regalia. The direct translation in Ojibwe for “Grand Entry” (a noun) would be <strong>biindigeshimowin</strong>. This is derived from the VAI verb biindige - s/he enters. This is combined with a the word part <strong>-shimo</strong> meaning “to dance.” We will talk more about “word parts” in the next lesson. So the VAI verb <strong>biindigeshimo</strong> means “s/he enters dancing, dances inside (as in a grand entry). To turn this into a noun, we add the ending <strong>-win</strong>.</p> 

                        <p>So here is where we really see how Ojibwe is more verb-based than English is. We want to say “The Grand Entry is on Friday.” Friday is <strong>naano-giizhigad</strong>, which basically means “day 5.” You'll see below, some days of the week are number-based but some are not. Anyway, in Ojibwe you don’t really use the English expression “on Friday,” but rather something more like “when it is Friday.” And instead of using the noun “the Grand Entry,” we instead use a verb meaning something like “They do their grand entry.” So instead of using the noun form with the <strong>-win</strong> ending, we use the verb <strong>bindigeshimowag</strong> - which is just like <strong>biindige</strong> but with the future prefix <strong>da-</strong>, and the 3rd person plural ending <strong>-wag</strong> to mean “They will do their grand entry” or “They will come in dancing.” Then to say “on Friday,” we start with the verb <strong>naano-giizhigad</strong>. This is a VII meaning “It is Friday.” The problem is that, it doesn’t mean “It is ON Friday,” it means “It is Friday” as in <i>today</i>. So instead, we put this verb in it’s Conjunct form so that it means “When it is Friday.” “They will do their Grand Entry when it is Friday,” or a more natural English translation, “The Grand Entry is on Friday,” gives us <strong>Naano-giizhigak da-biindegeshimowag</strong>.</p> 

                        <h2 id='devoicing'>Devoicing</h2>

                        <p>The dialog contains the word <strong>niwii-pi-giiwemin</strong>. First, this contains the verb <strong>giiwe</strong>, s/he goes home. Conjugating it for 1st person plural (excl) gives you <strong>nigiiwemin</strong>, or more commonly pronouned <strong>ingiiwemin</strong>. Then adding the prefix <strong>-wii-</strong> for future tense gives us <strong>niwii-kiiwemin</strong>. Next, we have the little particle <strong>bi-</strong> inserted before the main verb stem. The OPD translates this as “toward the speaker; this way; here; hither.” One of the clearest examples of the meaning of this particle is how it captures the distinction that in English is expressed with “go” vs. “come.” </p>

                        <p><strong>Iwidi nindizhaa</strong> - I am going there. </p>

                        <p><strong>Owidi bi-izhaa</strong> - S/he is coming here. </p> 

                        <p>But wait, we wrote <strong>pi</strong> not <strong>bi</strong> in the dialog, why is that? Recall from lesson 1, that the prefixes <strong>gii-</strong> and <strong>wii-</strong> cause a sound change in some consonants that follow. The B is “devoiced” to become a P. Similarly, in the paragraph above, for “we will go home,” we wrote <p>niwii-kiiwemin</p>, because the G in <strong>giiwe</strong> is “devoiced” to become a K. Also, in the dialog we have <strong>niwii-pabaamendanziin</strong>, “I don’t want to bother with it.” The verb for “bother with it; worry about it” is <strong>babaamendan</strong>. Here, the initial <strong>b-</strong> is devoiced into <strong>p-</strong> following <strong>wii-</strong>. </p>

                        <h2 id='vocab'>More Dialog Vocab</h2>

                        <p><strong>Ninga-anweshinimin</strong> - We will rest. This uses the word <strong>anweshin</strong>, s/he rests lying down. One might also use <strong>anwebi</strong> - s/he rests sitting. A large number of Ojibwe words work this way, needing to specify a position that the body is in. In this case, it isn’t really clear whether people would be resting in a chair or laying down in a bed; probably the chair is more likely, but nonetheless our speaker indicated that <strong>anweshin</strong> sounds more natural in this context, to express the idea of taking a rest once you arrive somewhere before diving into activities. It might imply taking a nap, or maybe not.  </p>

                        <p><strong>Gidaa-dagonaan ziinzibaakwad</strong> - You should put sugar in it. You can compare <strong>dagonan</strong> with <strong>biina’an</strong> - put it in something, but that is more used for hard physical objects like putting a coin in a box. For adding ingredients into food or drink, the more natural word is <strong>dagonan</strong> - add it in, mix it in. </p>

                        <p><strong>Giga-gabesh…</strong> You will stay overnight. This is based on the verb <strong>gabeshi</strong>, which loses it’s final <strong>i</strong> in the 1st and 2nd person forms. This is sometimes translated as “to camp,” but in the modern world of hotels and other options, it can refer to staying overnight somewhere in any sort of accommodation. </p>

                        <p>This is a good time to remind you about the difference between <strong>ga-</strong> and <strong>da-</strong>, two prefixes that both mark a future tense. The only difference is that <strong>ga-</strong> is used for first and second person, as in <strong>giga-gabesh</strong>, and <strong>da-</strong> for third person and VII verbs, as in <strong>Da-biichaa-giizhigad</strong>!</p> 

                        <h2 id='days-of-the-week'>Days of the week</h2>

                        <p>The words for days of the week are highly variable across dialects and communities. What we’ve taught here is: </p>

                        <p>Anama’e-giizhigad – Sunday (lit. “prayer day”)
                            <br/>nitam-anokii-giizhigad – Monday (lit. “start work day”)
                            <br/>niizho-giizhigad – Tuesday (lit. “day two”)
                            <br/>aabitoose – Wednesday (lit. “it is halfway”)
                            <br/>niiyo-giizhigad – Thursday (lit. “day four”)
                            <br/>ishkwaaj-anokii-giizhigad – Saturday (lit. “finished work day”)
                            <br/>naano-giizhigad – Friday (lit. “day five”)
                        </p>

                        <p>Tuesday, Thursday, and Friday are easy to remember as they are based on numbers. The rest of them are more   variable across dialects. We wanted to include a number-based and a non-number based day of the week in the dialog, so we went with Friday and Saturday. A pow-wow is usually scheduled for the weekend, so this makes sense. Note that the "Grand Entry" may be the start of a pow-wow, but more commonly there is one at the start of every individual session, so in reality, if the person in the dialog misses the one on Friday, they could still catch the one on Saturday. Ah, the sacrifices of reality that we make for our language dialogs.</p>

                        <h2 id='liquid-verbs'>Liquid verbs</h2>

                        <p>It is common for VII verbs that describe objects (and therefore function like adjectives) to have special forms depending on what kind of object it is. You may remember in lesson 9, for example, instead of saying that a shirt is big using <strong>michaa</strong> – it is big, we used a more specific word, <strong>michiigad</strong> – it (sheet-like) is big.</p> 

                        <p>Here we have another type of adjectival verb being used to describe liquids. We have the ordinary verbs </p>

                        <p><strong>wiisagan</strong> – it is bitter
                            <br/><strong>wiishkoban</strong> – it is sweet. 
                        </p>

                        <p>But since we're talking about coffee, a liquid, we use some special forms for liquid </p>

                        <p><strong>wiisagaagamin</strong> – it (a liquid) tastes bitter. 
                            <br/><strong>wiishkobaagamin</strong> – it (a liquid) tastes sweet. 
                        </p>

                    </div>
                </div>
            </main>
        </>
    );
};

export default lesson15;