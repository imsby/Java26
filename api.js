// 后端服务基础地址（与 grade-system application.yml 中 server.port 一致）
const API_BASE = "/api";

const REQUEST_TIMEOUT = 10000;

async function fetchWithTimeout(url, options = {}, timeout = REQUEST_TIMEOUT) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal
        });
        clearTimeout(timeoutId);
        return response;
    } catch (error) {
        clearTimeout(timeoutId);
        if (error.name === 'AbortError') {
            throw new Error('请求超时，请检查后端服务是否正常运行');
        }
        throw new Error('无法连接后端服务，请确认 grade-system 已启动（端口 8082）');
    }
}

function parseResponse(json) {
    if (json.code === 200) {
        return { success: true, message: json.msg, data: json.data };
    }
    return { success: false, message: json.msg || '请求失败', data: null };
}

async function requestJson(url, options = {}) {
    const response = await fetchWithTimeout(url, options);
    if (!response.ok) {
        throw new Error(`服务器错误: ${response.status}`);
    }
    const json = await response.json();
    return parseResponse(json);
}

// 用户登录
async function login(username, password) {
    try {
        const body = new URLSearchParams({ username, password });
        return await requestJson(`${API_BASE}/user/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body
        });
    } catch (error) {
        console.error('登录失败:', error.message);
        return { success: false, message: error.message, data: null };
    }
}

// 获取所有成绩
async function getAllScores() {
    try {
        return await requestJson(`${API_BASE}/score/all`);
    } catch (error) {
        console.error('获取成绩数据失败:', error.message);
        return { success: false, message: error.message, data: [] };
    }
}

// 按班级查询成绩
async function getScoresByClass(className) {
    try {
        return await requestJson(`${API_BASE}/score/class?className=${encodeURIComponent(className)}`);
    } catch (error) {
        console.error('按班级查询失败:', error.message);
        return { success: false, message: error.message, data: [] };
    }
}

// 新增成绩
async function addScore(score) {
    try {
        return await requestJson(`${API_BASE}/score/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(score)
        });
    } catch (error) {
        console.error('新增成绩失败:', error.message);
        return { success: false, message: error.message, data: null };
    }
}

// 更新成绩
async function updateScore(score) {
    try {
        return await requestJson(`${API_BASE}/score/update`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(score)
        });
    } catch (error) {
        console.error('更新成绩失败:', error.message);
        return { success: false, message: error.message, data: null };
    }
}

// 删除成绩
async function deleteScore(id) {
    try {
        return await requestJson(`${API_BASE}/score/${id}`, {
            method: 'DELETE'
        });
    } catch (error) {
        console.error('删除成绩失败:', error.message);
        return { success: false, message: error.message, data: null };
    }
}
