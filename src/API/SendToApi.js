import { ADD_EVENT, ADD_GAME_PLAY_INSTANCE, ADD_PUZZLE, ADD_SUBJECT, api } from './config'

let DEBUG = true

export const addSubject = async (userId, studyMode) => {
    console.log(`Log add subject for mode ${studyMode}`)
    if (DEBUG) {
        return
    }

    let response = await api.post(ADD_SUBJECT, {
        userId: userId,
        studyMode: studyMode,
    })

    console.log("Response: ", response)

    return response["data"]["data"]["db_id"]
}

export const createGamePlayInstance = async (userId, pid, startTime) => {
    let newTime = new Date()
    let time = newTime - startTime
    console.log(`Log create game play instance for user ${userId} starting puzzle ${pid} at ${time}`)
    if (DEBUG) {
        return
    }
    let response = await api.post(ADD_GAME_PLAY_INSTANCE, {
        userId: userId,
        pid: pid,
        startTime: time,
    });
    console.log("Response: ", response)
    return response["data"]["data"]["db_id"]
}

export const savePuzzle = async (puzzle_data) => {
    console.log(`Log save tactic puzzle: ${puzzle_data}`)
    let response = await api.post(ADD_PUZZLE, puzzle_data)
    console.log("Response: ", response)
    return response["data"]["data"]["db_id"]
}

export const addCellChange = async (userId, instanceId, startTime, puzzleState, correct, incorrect, solved) => {
    let newTime = new Date()
    let time = newTime - startTime
    console.log(`Log cell change to ${instanceId} at ${time}`)
    if (DEBUG) {
        return
    }
    let response = await api.post(ADD_EVENT, {
        userId: userId,
        gameplayId: instanceId,
        time: time,
        event: {
            type: "cellChange",
            puzzleState: puzzleState,
            correct: correct,
            incorrect: incorrect,
            solved: solved,
        }
    })
    console.log("Response: ", response)
    return response["data"]["data"]["idx"]
}

export const addStrugglingToggle = async (userId, instanceId, startTime, struggling) => {
    let newTime = new Date()
    let time = newTime - startTime
    console.log(`Log struggling change to ${instanceId} at ${time}`)
    if (DEBUG) {
        return
    }
    let response = await api.post(ADD_EVENT, {
        userId: userId,
        gameplayId: instanceId,
        time: time,
        event: {
            type: "strugglingToggle",
            struggling: struggling,
        }
    })
    console.log("Response: ", response)
    return response["data"]["data"]["idx"]
}

export const addHintToggle = async (userId, instanceId, startTime, hint, striked) => {
    let newTime = new Date()
    let time = newTime - startTime
    console.log(`Log hint toggle for ${hint} of ${instanceId} at ${time}`)
    if (DEBUG) {
        return
    }
    let response = await api.post(ADD_EVENT, {
        userId: userId,
        gameplayId: instanceId,
        event: {
            time: time,
            type: "hintToggle",
            hint: hint,
            striked: striked,
        }
    })
    console.log("Response: ", response)
    return response["data"]["data"]["idx"]
}

export const addButtonPress = async (userId, instanceId, startTime, button, data={}) => {
    let newTime = new Date()
    let time = newTime - startTime
    console.log(`Log button press ${button} for ${instanceId} at ${time}`)
    if (DEBUG) {
        return
    }
    let response = await api.post(ADD_EVENT, {
        userId: userId,
        gameplayId: instanceId,
        time: time,
        event: {
            type: "buttonClick",
            button: button,
            data: data,
        },
    })
    console.log("Response: ", response)
    return response["data"]["data"]["idx"]
}
