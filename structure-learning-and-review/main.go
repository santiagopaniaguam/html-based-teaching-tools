package main

import (
    "math/rand"
    "net/http"
    "time"
)

var sentences = []string{
    "________ be going to + base form _______",
    "_____________ am/are/is|am not/aren't/isn't _________",
    "_____________ am/are/is|am not/aren't/isn't + gerund ______________",
    "_____________ was/were|wasn't/weren't __________",
	"_____________ was/were|wasn't/weren't + gerund ______________",
    "There is/are|isn't/aren't ___________",
    "_______ have/has|haven't/hasn't + past participle _____________",
    "________ should/shouldn't + base form _________",
    "_________ can/can't + base form _______________",
    "___________ could'couldn't + base form _______________",
    "How much/many ______?",
    "Is/Are there any ______?",
    "There was/were|wasn't/weren't ________",
    "How old is/are _____ ?",
    "Where _______?",
    "What _______?",
    "When  _______?",
    "Who  _______?",
    "How  _______?",
    "Why  _______?",
    "Which  _______?",
    "Whose  _______?",
    "How often ________?",
    "What time _______?",
    "_____ don't/doesn't + base form ______",
    "Don't + base form ___________",
    "______ would like ________",
    "_____ would + base form ______",
    "_________ would rather/ would rather not + ________ ",
    "________ am/are/is | am not/aren't/isn't + gerund ________",
    "______ have/has to + base form _________",
    "_______ could/might/would + be able to + base form __________",
    "___________ will + base form ____________",
    "_______ use to/ used to + base form ________",
    "________ be used to + base form ________",
    "________ get used to + base form _____________",
    "_________ am/are/is + past participle _______",
    "_________ was/were + past participle ___________",
    "__________ as + adjetive + as ___________",
    "____________ ought to + base form ________",
    "________ had better/'d better/had better not + base form _________",
    "___________ must + base form _______",
    "____________ be supossed to + base form _______",
    "_________ in order to ________",
    "_________, aux.verb + <pronoun> ?",
    "_________ had/hadn't + past participle _______",
    "_______ get/got + object + infinitive _________",
	"_____ have/had + object + base form ________",
	"_____ get/got | have/had ______ + past participle ________",
    "_______ mod.verb + have + past participle __________",
    "_______ mod.verb + have been + past partiple _______",
	"___________ (that) __________",
	"___________ who/whom __________",
    "_______ each other/one another _________",
    "_________ wish/wishes + __________ + past perfect + ______",
	"_________ have/has | haven't/hasn't + been + gerund ______",
	"___________ should have + past participle ________",
	"If only ________ + past perfect _______",
	"Either____or____",
	"Neither____nor____",
	"Not only____but____",
	"so____that____",
	"_______, and + gerund + aux.verb + too.",
	"_______ and so + aux.verb + gerund.",
	"________, and neither + aux.verb + gerund.",	
	"________, and + gerund + aux.verb + either.",
	"________ would always + base form ",
	"___________ no matter __________",
	"If it weren't for/ If it hadn't been for ___",
}

func enableCORS(next http.HandlerFunc) http.HandlerFunc {
    return func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Access-Control-Allow-Origin", "*")
        w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
        w.Header().Set("Access-Control-Allow-Headers", "Accept, Content-Type, Content-Length, Accept-Encoding")

        if r.Method == "OPTIONS" {
            w.WriteHeader(http.StatusOK)
            return
        }

        next(w, r)
    }
}

func getVerbPhrase(w http.ResponseWriter, r *http.Request) {
    randomIndex := rand.Intn(len(sentences))
    // Ensure we're sending plain text without any HTML wrapping
    w.Header().Set("Content-Type", "text/plain")
    w.Write([]byte(sentences[randomIndex]))
}

func main() {
    rand.Seed(time.Now().UnixNano())

    mux := http.NewServeMux()
    basePath := "/structure-learning-and-review"

    mux.HandleFunc(basePath+"/api/verb", enableCORS(getVerbPhrase))
    
    mux.HandleFunc(basePath+"/", func(w http.ResponseWriter, r *http.Request) {
        if r.URL.Path == basePath+"/" || r.URL.Path == basePath {
            http.ServeFile(w, r, "index.html")
            return
        }
        http.NotFound(w, r)
    })

    println("Structure Learning Server starting on http://localhost:8080" + basePath + "/")
    err := http.ListenAndServe(":8080", mux)
    if err != nil {
        panic(err)
    }
}