import { type Message } from "../types/message"


export default class Queue{

    head:number;
    tail:number;
    items: Map<number, Message>;
    constructor(){
        this.head=0;
        this.items=new Map<number,Message>()
        this.tail=0;
    }

    enqueue(message:Message):string{
        this.items.set(this.head,message);
        this.head++;
        return "Message Added to queue"
    }

    dequeue(): Message | undefined {

        if(this.tail==this.head){
            return undefined;
        }
        const msg = this.items.get(this.tail);
        this.items.delete(this.tail);
        this.tail++;
        return msg;
    }

    length():number{
        return this.head-this.tail;
    }
}