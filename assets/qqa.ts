import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('qqa')
export class qqa extends Component {
    start() {
        let a = 10;
        console.log('hello world');
    }

    update(deltaTime: number) {
        console.log('a');
    }
}


