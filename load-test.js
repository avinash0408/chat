import ws from 'k6/ws';
import { check } from 'k6';

export let options = {
    vus: 500,        // 500 virtual users
    duration: '30s', // run for 30 seconds
};

export default function () {
    const url = 'ws://localhost:8080/ws/websocket';
    const res = ws.connect(url, {}, function (socket) {
        socket.on('open', () => {
            socket.send(JSON.stringify({
                destination: '/app/chat.send',
                body: JSON.stringify({ content: 'hello', roomId: 'test' })
            }));
        });
        socket.setTimeout(function () {
            socket.close();
        }, 5000);
    });
    check(res, { 'status is 101': (r) => r && r.status === 101 });
}