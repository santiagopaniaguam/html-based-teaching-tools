from flask import Flask, render_template, request, session, Response, Blueprint
import random
from datetime import datetime

app = Flask(__name__, static_url_path='/cold-reading/static')
app.secret_key = 'mystic_cold_reading_secret_key_2024'

# Create a blueprint with the /cold-reading prefix
bp = Blueprint('main', __name__, url_prefix='/cold-reading')

# Cold reading prediction components
# These are designed to demonstrate the Barnum effect - statements that feel personal but apply to many people

PERSONALITY_PREDICTIONS = [
    "You have a great need for other people to like and admire you, yet you tend to be critical of yourself. This internal conflict often manifests in how you present yourself to the world - carefully crafted on the outside, while internally questioning every decision you make. You've learned to mask your self-doubt with confidence, but in quiet moments, you wonder if you're truly good enough. This duality is both your strength and your challenge, as it drives you to constantly improve while sometimes holding you back from taking risks that could lead to growth.",

    "While you have some personality weaknesses, you are generally able to compensate for them through determination and self-awareness. You've developed coping mechanisms over the years, learning to work around your limitations rather than being defeated by them. Others may not notice these struggles because you've become adept at presenting your best self. However, you know that beneath the surface, there are parts of yourself you're still working to understand and accept. This ongoing journey of self-improvement is what makes you resilient and adaptable.",

    "You have considerable unused capacity that you have not turned to your advantage. There are talents and abilities within you that remain dormant, waiting for the right moment or the right circumstances to emerge. Perhaps it's a creative skill you've neglected, an intellectual pursuit you've set aside, or emotional depths you haven't fully explored. You sense this potential within yourself, sometimes feeling frustrated that life's demands have prevented you from fully developing these aspects of who you are. The awareness of this untapped potential is both exciting and somewhat melancholic.",

    "Disciplined and self-controlled on the outside, you tend to be worrisome and insecure on the inside. People see you as someone who has it together, who can handle pressure and maintain composure in challenging situations. But internally, you're often battling doubts and anxieties that others rarely witness. You've mastered the art of the calm exterior while your mind races through worst-case scenarios and contingency plans. This contrast between your outer presentation and inner experience can be exhausting, yet it's also what has helped you navigate difficult situations successfully.",

    "You pride yourself on being an independent thinker and do not accept others' statements without satisfactory proof. You have a natural skepticism that serves you well in a world full of misinformation and empty promises. This critical thinking ability means you question assumptions, seek evidence, and form your own opinions rather than simply accepting what you're told. However, this trait can sometimes make you appear stubborn or overly cautious to others. You value intellectual honesty and authenticity, even when it means standing alone in your convictions.",

    "At times you are extroverted, affable, and sociable, while at other times you are introverted, wary, and reserved. This fluctuation isn't inconsistency - it's adaptability and depth. You can be the life of the party when the situation calls for it, engaging with others with warmth and enthusiasm. Yet you also need periods of solitude to recharge and reflect, times when social interaction feels draining rather than energizing. You've learned to read situations and adjust your energy accordingly, though this flexibility sometimes leaves you wondering which version of yourself is the 'real' you.",

    "You prefer a certain amount of change and variety and become dissatisfied when hemmed in by restrictions and limitations. Routine, while sometimes necessary, can feel suffocating to your spirit. You thrive when there are new experiences to explore, fresh challenges to tackle, and opportunities to break from the monotonous. This need for variety isn't about being flighty or uncommitted - it's about growth and stimulation. When circumstances force you into rigid patterns or unchanging environments, you feel a restlessness that can affect your mood and motivation.",

    "Security is one of your major goals in life, though you also value freedom and independence deeply. You find yourself constantly trying to balance these sometimes competing desires - wanting the stability of knowing your needs are met while also craving the liberty to make your own choices without constraints. This tension influences many of your life decisions, from career choices to relationships. You're drawn to opportunities that offer both safety and autonomy, though you know that perfect balance is rare. The challenge of honoring both these values shapes much of your life's direction."
]

PAST_PREDICTIONS = [
    "You have had a difficult experience in your past that taught you an important lesson about trust. Someone you believed in, perhaps a friend, family member, or romantic partner, let you down in a significant way. This wasn't just a minor disappointment - it was a betrayal that shook your understanding of relationships and made you more cautious about who you let into your inner circle. While the pain has faded with time, the lesson remains. You're now more discerning about trust, taking longer to open up fully to others. This wariness protects you, but sometimes you wonder if it also prevents you from experiencing the kind of deep connection you once believed in.",

    "There was a time in your childhood when you felt misunderstood by the people around you. Perhaps your interests were different from your peers, or your emotional needs weren't fully recognized by the adults in your life. You remember feeling isolated, like you were speaking a language nobody else could understand. This experience shaped how you relate to others today - you've become particularly attuned to when people feel left out or overlooked, and you make efforts to be understanding in ways you wished others had been for you. That lonely child still lives within you, occasionally resurfacing when you feel unseen or unheard.",

    "You once gave up on something important, but that experience made you stronger today. Whether it was a dream, a relationship, a career path, or a personal goal, you reached a point where you had to let it go. At the time, it felt like failure - like you weren't strong enough or capable enough to see it through. The disappointment was heavy, and you carried regret for some time. However, with perspective, you've come to see that letting go was actually an act of wisdom and self-preservation. That experience taught you about resilience, about choosing your battles, and about the courage it takes to redirect your path when something isn't serving you.",

    "A past relationship, either romantic or friendship, ended in a way that still affects how you connect with others today. The ending might have been abrupt, messy, or left too many things unsaid. Perhaps you were the one who ended it, or perhaps it was ended for you - either way, the aftershocks continue to influence your relationships. You find yourself either repeating certain patterns or deliberately avoiding them. You notice echoes of that past connection in new relationships, sometimes seeing warning signs that others might miss. This heightened awareness is both a gift and a burden, helping you protect yourself while also making it harder to be fully present with new people.",

    "You've overcome an obstacle that others didn't think you could handle, and this victory quietly fuels your confidence today. There was a challenge - perhaps academic, professional, personal, or health-related - where people doubted you. Maybe they expressed their doubts directly, or perhaps you simply sensed their lack of faith in your abilities. But you proved them wrong. The journey wasn't easy, and there were moments when you doubted yourself too. However, pushing through that difficulty fundamentally changed how you see yourself. You discovered reserves of strength and determination you didn't know you possessed. Now, when facing new challenges, you draw on the memory of that triumph."
]

FUTURE_PREDICTIONS = [
    "An opportunity for personal growth will present itself in the coming months, possibly related to communication and how you express yourself. This may manifest as a chance to speak up in a situation where you've previously remained silent, to share your ideas in a professional setting, or to have a difficult but necessary conversation with someone important in your life. The universe is creating circumstances that will push you out of your communication comfort zone. While this may feel uncomfortable at first, embracing this opportunity will open doors you didn't even know existed. Pay attention to moments that make you feel nervous about speaking - those are likely the moments that will lead to transformation.",

    "You will face a choice that requires you to balance your heart and your mind, and neither path will be clearly right or wrong. Logic will point you in one direction, offering practical reasons and sensible arguments. Your emotions, however, will pull you toward something different - perhaps less practical but more aligned with your deeper desires. This decision will be significant, affecting your path forward in meaningful ways. The challenge won't be in making the choice itself, but in honoring both your rational thinking and your emotional truth. You may need to find a third option that integrates both, or you may need to finally decide which voice - head or heart - you trust more in this particular situation.",

    "A person from your past may re-enter your life, bringing with them either closure or new beginnings - possibly both. This could be someone you've thought about occasionally over the years, or someone whose absence has left questions unanswered. Their return isn't necessarily physical; it might be a message, a memory resurfacing with new meaning, or encountering someone who reminds you of them. This reconnection will offer you a chance to see old dynamics with fresh eyes, to understand what you couldn't comprehend before. Whether this leads to reconciliation, final closure, or simply a brief moment of recognition, it will help you heal something that has been quietly waiting for resolution.",

    "Your hard work will soon be recognized, though not in the way you initially expected or hoped for. You've been putting in effort - perhaps in your career, your personal development, or your relationships - and while recognition may seem slow in coming, it is coming. However, the acknowledgment may arrive from an unexpected source, or in a form different from what you envisioned. Perhaps you were hoping for a promotion but instead receive an opportunity that's equally valuable. Or maybe the recognition comes from someone whose opinion you didn't realize mattered so much. Stay open to validations that arrive in unconventional packages.",

    "You will need to trust your intuition more in an upcoming decision about your career or education, even when others question your choice. A situation will arise where the logical path seems clear to everyone around you, but something inside you hesitates. That inner voice - that gut feeling - is trying to tell you something important. In this case, your intuition is picking up on factors that aren't visible in spreadsheets or advice from others. This doesn't mean logic should be completely ignored, but rather that your instinctive knowledge about yourself and your path deserves equal weight. The courage to follow your intuition, even when it contradicts conventional wisdom, will lead you toward authentic success."
]

ADVICE = [
    "Remember that vulnerability is not weakness - it's actually a sign of tremendous courage to show your true self to others. In a world that often rewards masks and performances, allowing people to see your authentic self, including your fears, doubts, and imperfections, is revolutionary. The walls you've built to protect yourself may have served their purpose at one time, but they may now be preventing the very connections you crave. Consider gradually lowering your guard with people who have earned your trust. True intimacy - whether in friendship, romance, or even professional relationships - requires the risk of being seen. The people worthy of your vulnerability will honor it, not exploit it.",

    "Don't let fear of failure prevent you from pursuing what truly matters to you, because the regret of not trying often weighs heavier than the disappointment of attempting and falling short. You have dreams and desires that you've been pushing aside, telling yourself it's not the right time, or that the risks are too great. But consider this: looking back from the future, which will you regret more - the failures from things you tried, or the 'what ifs' from things you never attempted? Failure is temporary and often instructive, but the ache of unfulfilled potential can last a lifetime. Give yourself permission to pursue what lights you up, even if success isn't guaranteed.",

    "The answers you seek are often found not by thinking harder, but by listening more carefully - to yourself, to others, and to the subtle wisdom of your circumstances. You have a tendency to over-analyze, to run scenarios through your mind repeatedly, believing that if you just think long enough, clarity will emerge. Sometimes it does, but often, the answer is already present in quieter forms: in your body's reactions, in the patterns of what energizes versus drains you, in the advice that keeps appearing from multiple sources. Practice stillness. Pay attention to what resonates versus what only makes logical sense. The mind is a powerful tool, but it's not the only source of truth.",

    "Your greatest strength lies in your ability to adapt and navigate change, so embrace transformation rather than resist it. Life has taught you to be flexible, to adjust your approach when circumstances shift. This adaptability is a gift, though you may sometimes see it as a lack of stability or consistency. The truth is that those who thrive in our rapidly changing world are not the rigid ones who cling to how things 'should' be, but the resilient ones who can flow with what is. When change comes - and it will come - trust your proven ability to land on your feet. You've done it before, and you'll do it again.",

    "Trust that the skills and experiences you're developing now will serve you in ways you cannot yet imagine or predict. You may sometimes feel like you're wandering, that your path lacks clear direction, or that what you're learning has no obvious application. But life has a way of weaving seemingly unrelated threads into a coherent tapestry. That hobby you've been exploring, that difficult situation you're navigating, that skill you're reluctantly developing - these are all preparing you for opportunities and challenges that haven't yet arrived. Nothing is wasted. Your varied experiences are creating a unique perspective and capability set that will prove valuable in unexpected ways."
]

@bp.route('/')
def index():
    return render_template('index.html')

@bp.route('/predict', methods=['POST'])
def predict():
    # Get form data (we'll use these to add slight variations, but predictions are mostly general)
    name = request.form.get('name', 'Friend')
    age_range = request.form.get('age_range', '')
    motivation = request.form.get('motivation', '')
    challenge = request.form.get('challenge', '')

    # Select random predictions from each category
    # This creates variety while maintaining the cold reading principle
    personality = random.choice(PERSONALITY_PREDICTIONS)
    past = random.choice(PAST_PREDICTIONS)
    future = random.choice(FUTURE_PREDICTIONS)
    advice_text = random.choice(ADVICE)

    # Add a personalized greeting
    prediction = {
        'name': name,
        'personality': personality,
        'past': past,
        'future': future,
        'advice': advice_text,
        'age_range': age_range,
        'motivation': motivation,
        'challenge': challenge
    }

    # Store prediction in session for download
    session['last_prediction'] = prediction

    return render_template('result.html', prediction=prediction)

@bp.route('/download')
def download():
    prediction = session.get('last_prediction')

    if not prediction:
        return "No prediction available to download", 404

    # Format the prediction as a beautiful text file
    content = f"""╔════════════════════════════════════════════════════════════════════╗
║              🔮 YOUR MYSTICAL PREDICTION 🔮                        ║
╚════════════════════════════════════════════════════════════════════╝

Name: {prediction['name']}
Age Range: {prediction['age_range']}
Motivation: {prediction['motivation']}
Current Challenge: {prediction['challenge']}

────────────────────────────────────────────────────────────────────

✨ YOUR PERSONALITY

{prediction['personality']}

────────────────────────────────────────────────────────────────────

🕰️ YOUR PAST

{prediction['past']}

────────────────────────────────────────────────────────────────────

🔮 YOUR FUTURE

{prediction['future']}

────────────────────────────────────────────────────────────────────

💡 ADVICE FOR YOU

{prediction['advice']}

────────────────────────────────────────────────────────────────────

🎓 THE TRUTH ABOUT COLD READING

This prediction was generated using cold reading techniques, which
demonstrate the Barnum Effect - statements that feel personal but
apply to many people. These techniques are used by "psychics" and
"mentalists" to create seemingly accurate predictions.

Generated by Cold Reading Demonstration
An educational tool to teach cold reading techniques
Generated on: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
"""

    # Create a response with the text file
    response = Response(content, mimetype='text/plain')
    response.headers['Content-Disposition'] = f'attachment; filename=mystical_prediction_{datetime.now().strftime("%Y%m%d_%H%M%S")}.txt'

    return response

@bp.route('/learn')
def learn():
    return render_template('learn.html')

# Register the blueprint
app.register_blueprint(bp)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)
