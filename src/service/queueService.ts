import { randomUUIDv7 } from "bun"
import type { Message } from "../types/message"
import { RETRY_ATTEMPT } from "../constants"
import Queue from "../queue/queue"

const queue=new Queue()

const produce = (payload: any): string => {
    const message:Message={
        id:randomUUIDv7(),
        Payload:payload,
        status:"Pending",
        date:new Date(),
        Attempt:RETRY_ATTEMPT,
    }
    return queue.enqueue(message);
    
}

const consume=():Message|undefined=>{
    return queue.dequeue()
}

const status=():string=>{
    const len=queue.length();
    return len==0?"Queue is empty":`Queue has pending ${len}`
}

export const service={produce,consume,status}