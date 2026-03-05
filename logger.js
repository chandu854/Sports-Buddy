export function logAction(action, user="unknown") {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] User: ${user} - Action: ${action}`);
}
