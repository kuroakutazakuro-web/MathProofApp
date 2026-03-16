// ==========================================
// 1. オリジナルブロックの定義
// ==========================================
Blockly.Blocks['term_tan'] = { init: function() { this.appendDummyInput().appendField("tan θ"); this.setOutput(true, "Math"); this.setColour(230); } };
Blockly.Blocks['term_sin'] = { init: function() { this.appendDummyInput().appendField("sin θ"); this.setOutput(true, "Math"); this.setColour(230); } };
Blockly.Blocks['term_cos'] = { init: function() { this.appendDummyInput().appendField("cos θ"); this.setOutput(true, "Math"); this.setColour(230); } };
Blockly.Blocks['custom_number'] = { init: function() { this.appendDummyInput().appendField(new Blockly.FieldNumber(1), "NUM"); this.setOutput(true, "Math"); this.setColour(210); } };
Blockly.Blocks['math_fraction'] = { init: function() { this.appendValueInput("NUMERATOR").setCheck("Math").appendField("分子"); this.appendDummyInput().appendField("  ---"); this.appendValueInput("DENOMINATOR").setCheck("Math").appendField("分母"); this.setOutput(true, "Math"); this.setColour(260); } };
Blockly.Blocks['math_add'] = { init: function() { this.appendValueInput("A").setCheck("Math"); this.appendDummyInput().appendField("＋"); this.appendValueInput("B").setCheck("Math"); this.setOutput(true, "Math"); this.setInputsInline(true); this.setColour(260); } };
Blockly.Blocks['math_multiply'] = { init: function() { this.appendValueInput("A").setCheck("Math"); this.appendDummyInput().appendField("×"); this.appendValueInput("B").setCheck("Math"); this.setOutput(true, "Math"); this.setInputsInline(true); this.setColour(260); } };
Blockly.Blocks['math_square'] = { init: function() { this.appendValueInput("A").setCheck("Math"); this.appendDummyInput().appendField("の2乗 (²)"); this.setOutput(true, "Math"); this.setInputsInline(true); this.setColour(260); } };

Blockly.Blocks['formula_1'] = { init: function() { this.appendDummyInput().appendField("公式①: sin² θ + cos² θ = 1"); this.setOutput(true, "Formula"); this.setColour(300); } };
Blockly.Blocks['formula_2'] = { init: function() { this.appendDummyInput().appendField("公式②: tan θ = sin θ / cos θ"); this.setOutput(true, "Formula"); this.setColour(300); } };
Blockly.Blocks['formula_3'] = { init: function() { this.appendDummyInput().appendField("公式③: 1 + tan² θ = 1 / cos² θ"); this.setOutput(true, "Formula"); this.setColour(300); } };

Blockly.Blocks['proof_step'] = { init: function() { this.appendDummyInput().appendField("証明ステップ"); this.appendStatementInput("OPERATIONS").setCheck("Operation"); this.setPreviousStatement(true, "ProofStep"); this.setNextStatement(true, "ProofStep"); this.setColour(120); } };
Blockly.Blocks['replace_operation'] = { init: function() { this.appendValueInput("VALUE").setCheck("Math").appendField("式"); this.appendDummyInput().appendField("を"); this.appendValueInput("FORMULA").setCheck("Formula"); this.appendDummyInput().appendField("で"); this.appendValueInput("REPLACEMENT").setCheck("Math"); this.appendDummyInput().appendField("にする"); this.setInputsInline(true); this.setPreviousStatement(true, "Operation"); this.setNextStatement(true, "Operation"); this.setColour(160); } };
Blockly.Blocks['common_denominator_operation'] = { init: function() { this.appendValueInput("VALUE").setCheck("Math").appendField("式"); this.appendDummyInput().appendField("を通分して"); this.appendValueInput("REPLACEMENT").setCheck("Math"); this.appendDummyInput().appendField("にする"); this.setInputsInline(true); this.setPreviousStatement(true, "Operation"); this.setNextStatement(true, "Operation"); this.setColour(160); } };
Blockly.Blocks['conclusion_operation'] = { init: function() { this.appendDummyInput().appendField("よって"); this.appendValueInput("VALUE").setCheck("Math"); this.appendDummyInput().appendField("となる"); this.setInputsInline(true); this.setPreviousStatement(true, "Operation"); this.setNextStatement(false); this.setColour(180); } };

// ==========================================
// 2. ツールボックスのベース定義
// ==========================================
const baseToolbox = {
  "kind": "categoryToolbox",
  "contents": [
    { "kind": "category", "name": "項（数・関数）", "colour": "#5b67a5", "contents": [{ "kind": "block", "type": "custom_number" }, { "kind": "block", "type": "term_sin" }, { "kind": "block", "type": "term_cos" }, { "kind": "block", "type": "term_tan" }] },
    { "kind": "category", "name": "演算", "colour": "#5ba58c", "contents": [{ "kind": "block", "type": "math_fraction" }, { "kind": "block", "type": "math_add" }, { "kind": "block", "type": "math_multiply" }, { "kind": "block", "type": "math_square" }] },
    { "kind": "category", "name": "公式（武器）", "colour": "#8c5ba5", "contents": [{ "kind": "block", "type": "formula_1" }, { "kind": "block", "type": "formula_2" }, { "kind": "block", "type": "formula_3" }] },
    { "kind": "category", "name": "証明・変形", "colour": "#5b8c5b", "contents": [{ "kind": "block", "type": "proof_step" }, { "kind": "block", "type": "replace_operation" }, { "kind": "block", "type": "common_denominator_operation" }, { "kind": "block", "type": "conclusion_operation" }] }
  ]
};

const workspace = Blockly.inject('blocklyDiv', { toolbox: baseToolbox, scrollbars: true, trashcan: true });

workspace.addChangeListener(() => {
    const state = Blockly.serialization.workspaces.save(workspace);
    document.getElementById('outputArea').innerText = JSON.stringify(state, null, 2);
});

// ==========================================
// 3. 外部JSONからの問題ロード機能
// ==========================================
let currentProblemIndex = 1; 
let currentProblemData = null;
let currentHintStep = 1;

async function loadProblem(index) {
    try {
        const response = await fetch(`problems/${index}.json?t=${new Date().getTime()}`);
        if (!response.ok) {
            document.getElementById('resultArea').innerHTML = "<span style='color: #e91e63;'>全ステージクリア！おめでとうございます！🎉</span>";
            return;
        }
        currentProblemData = await response.json();
        
        document.getElementById('stageInfo').innerText = "STAGE " + index;
        document.getElementById('mathText').innerText = currentProblemData.mathText;
        document.getElementById('resultArea').innerHTML = "";
        currentHintStep = 1; 
        if (window.MathJax) { MathJax.typesetPromise(); }

        let newToolbox = JSON.parse(JSON.stringify(baseToolbox));
        let problemCategory = { "kind": "category", "name": "✨この問題の式", "colour": "#ff5722", "contents": [] };
        
        if (currentProblemData.initialState && currentProblemData.initialState.blocks && currentProblemData.initialState.blocks.blocks) {
            currentProblemData.initialState.blocks.blocks.forEach(b => {
                if (b.type !== "proof_step") {
                    let tbBlock = JSON.parse(JSON.stringify(b));
                    tbBlock.kind = "block";
                    delete tbBlock.x; delete tbBlock.y; delete tbBlock.id;
                    problemCategory.contents.push(tbBlock);
                }
            });
        }
        if (problemCategory.contents.length > 0) {
            newToolbox.contents.unshift(problemCategory);
        }
        workspace.updateToolbox(newToolbox);

        workspace.clear();
        Blockly.serialization.workspaces.load(currentProblemData.initialState, workspace);

        document.getElementById('completeBtn').style.display = "inline-block";
        document.getElementById('hintBtn').style.display = "inline-block";
        document.getElementById('showAnswerBtn').style.display = "inline-block";
        document.getElementById('retryBtn').style.display = "inline-block";
        document.getElementById('nextBtn').style.display = "none";

    } catch (error) {
        console.error("エラー詳細:", error);
        document.getElementById('resultArea').innerHTML = `<span style='color: red;'>エラー詳細: ${error.message}</span>`;
    }
}

loadProblem(currentProblemIndex);

// ==========================================
// 4. ブロックを数式に翻訳するジェネレーター
// ==========================================
const mathGen = new Blockly.Generator('MATH');

mathGen.forBlock['custom_number'] = function(block) { return [String(block.getFieldValue('NUM')), 0]; };
mathGen.forBlock['term_sin'] = function(block) { return ['sin(x)', 0]; };
mathGen.forBlock['term_cos'] = function(block) { return ['cos(x)', 0]; };
mathGen.forBlock['term_tan'] = function(block) { return ['tan(x)', 0]; };
mathGen.forBlock['math_add'] = function(block) {
    const a = mathGen.valueToCode(block, 'A', 0) || '0';
    const b = mathGen.valueToCode(block, 'B', 0) || '0';
    return [`(${a} + ${b})`, 0];
};
mathGen.forBlock['math_multiply'] = function(block) {
    const a = mathGen.valueToCode(block, 'A', 0) || '1';
    const b = mathGen.valueToCode(block, 'B', 0) || '1';
    return [`(${a} * ${b})`, 0];
};
mathGen.forBlock['math_fraction'] = function(block) {
    const num = mathGen.valueToCode(block, 'NUMERATOR', 0) || '0';
    const den = mathGen.valueToCode(block, 'DENOMINATOR', 0) || '1';
    return [`(${num}) / (${den})`, 0];
};
mathGen.forBlock['math_square'] = function(block) {
    const a = mathGen.valueToCode(block, 'A', 0) || '0';
    return [`(${a})^2`, 0];
};

// ==========================================
// 5. ツリー探索型 AI判定エンジン
// ==========================================
document.getElementById('completeBtn').addEventListener('click', () => {
    if (!currentProblemData) return;
    const resultArea = document.getElementById('resultArea');
    const outputArea = document.getElementById('outputArea');
    
    outputArea.innerText = "【AI判定ログ（代入検証）】\n====================\n";

    const allBlocks = workspace.getAllBlocks(false);
    const proofSteps = allBlocks.filter(b => b.type === 'proof_step');

    if (proofSteps.length === 0) {
        resultArea.innerHTML = "<span style='color: #ff9800;'>証明ステップの枠がありません。</span>";
        return;
    }

    // ★神修正：最初の「証明ステップ」の中身だけを上から順に辿る（ゴミブロック無視）
    let currentBlock = proofSteps[0].getInputTargetBlock('OPERATIONS');
    let operations = [];
    while (currentBlock) {
        operations.push(currentBlock);
        currentBlock = currentBlock.getNextBlock();
    }

    if (operations.length === 0) {
        resultArea.innerHTML = "<span style='color: #ff9800;'>証明ステップの中にブロックが組まれていません。</span>";
        return;
    }

    let isAllStepsValid = true;
    let stepCount = 1;
    const testScope = { x: 0.5 }; 

    for (let block of operations) {
        if (block.type === 'replace_operation' || block.type === 'common_denominator_operation') {
            const beforeStr = mathGen.valueToCode(block, 'VALUE', 0);
            const afterStr = mathGen.valueToCode(block, 'REPLACEMENT', 0);

            if (!beforeStr || !afterStr) {
                outputArea.innerText += `Step ${stepCount}: ❌ 式が空っぽです\n\n`;
                isAllStepsValid = false;
                stepCount++;
                continue;
            }

            try {
                const beforeVal = math.evaluate(beforeStr, testScope);
                const afterVal = math.evaluate(afterStr, testScope);
                const isStepCorrect = Math.abs(beforeVal - afterVal) < 0.000001;

                // UIのログ用に、見栄えを x から θ に変える
                const displayBefore = beforeStr.replace(/x/g, 'θ');
                const displayAfter = afterStr.replace(/x/g, 'θ');

                outputArea.innerText += `Step ${stepCount}: ${block.type === 'replace_operation' ? '公式変形' : '通分操作'}\n`;
                outputArea.innerText += `  [前] ${displayBefore}\n       = ${beforeVal.toFixed(6)}\n`;
                outputArea.innerText += `  [後] ${displayAfter}\n       = ${afterVal.toFixed(6)}\n`;
                outputArea.innerText += `  -> 判定: ${isStepCorrect ? "⭕ 一致 (正しい変形)" : "❌ 不一致 (数学的誤り)"}\n\n`;

                if (!isStepCorrect) isAllStepsValid = false;

            } catch (e) {
                outputArea.innerText += `Step ${stepCount}: ❌ 計算エラー（式が不完全です）\n\n`;
                isAllStepsValid = false;
            }
            stepCount++;
        }
    }

    // 結論ブロックが最後にくっついているかチェック
    const lastBlock = operations[operations.length - 1];
    const hasConclusion = (lastBlock && lastBlock.type === 'conclusion_operation');

    if (isAllStepsValid && hasConclusion) {
        resultArea.innerHTML = "<span style='color: #4caf50;'>大正解！すべての変形が数学的に正しいとAIが証明しました！🎉</span>";
        document.getElementById('completeBtn').style.display = "none";
        document.getElementById('hintBtn').style.display = "none";
        document.getElementById('showAnswerBtn').style.display = "none";
        document.getElementById('retryBtn').style.display = "none";
        document.getElementById('nextBtn').style.display = "inline-block";
    } else if (!isAllStepsValid) {
        resultArea.innerHTML = "<span style='color: #f44336;'>うーん、途中の式の変形に間違いが含まれています。黒い画面のログを確認してみましょう。</span>";
    } else {
        resultArea.innerHTML = "<span style='color: #ff9800;'>式の変形は完璧です！最後に「よって〜となる」ブロックで結論を宣言しましょう。</span>";
    }
});

document.getElementById('nextBtn').addEventListener('click', () => {
    currentProblemIndex++;
    loadProblem(currentProblemIndex);
});

document.getElementById('retryBtn').addEventListener('click', () => {
    loadProblem(currentProblemIndex);
});

document.getElementById('showAnswerBtn').addEventListener('click', () => {
    const resultArea = document.getElementById('resultArea');
    if (currentProblemData && currentProblemData.answerState) {
        try {
            workspace.clear();
            Blockly.serialization.workspaces.load(currentProblemData.answerState, workspace);
            resultArea.innerHTML = "<span style='color: #f44336;'>【解答例】このようにブロックを組み立てて証明を完成させます。</span>";
            const state = Blockly.serialization.workspaces.save(workspace);
            document.getElementById('outputArea').innerText = JSON.stringify(state, null, 2);
        } catch (error) {
            console.error("解答データの読み込みエラー:", error);
            resultArea.innerHTML = "<span style='color: red;'>エラー: 解答データの構造が壊れています。</span>";
        }
    } else {
        resultArea.innerHTML = "<span style='color: #ff9800;'>この問題にはまだ解答データが用意されていません。</span>";
    }
});

document.getElementById('hintBtn').addEventListener('click', () => {
    const resultArea = document.getElementById('resultArea');
    if(currentProblemData && currentProblemData.hints) {
        if (currentHintStep > currentProblemData.hints.length) {
            currentHintStep = 1; 
        }
        resultArea.innerHTML = `<span style='color: #2196f3;'>【ヒント ${currentHintStep}/${currentProblemData.hints.length}】${currentProblemData.hints[currentHintStep - 1]}</span>`;
        currentHintStep++;
    }
});