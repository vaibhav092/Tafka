export type messageStatus='Success'|'Error'|'Pending'

export interface Message{
    id:string,
    Payload:any,
    status:messageStatus,
    Attempt:number,
    date:Date,
    error?:string
}