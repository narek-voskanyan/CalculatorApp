export default class DragAndDrop {

    constructor(container, onDrop, getMode) {
        this.container = container;
        this.onDrop = onDrop;
        this.getMode = getMode
    }

        init() {

            let dragField
            let draggedCalculatorFieldClass
            let draggedCalculatorClass
            let draggedCalculatorButtonClass

            //dragable value for calculators
            let isDragAllowed = false
            //dragstart value 
            let isDragging = false
            let currentCalculator = null
            
            this.container.addEventListener('mousedown', (event) =>{
                const controlField = event.target.closest('.calculator-control-list');
                const mainField = event.target.closest('.calculator-list');

               
        
                    if(controlField){

                        dragField = event.target.closest('.calculator-control-list');
                        draggedCalculatorClass = '.calculator-control-row'
                        draggedCalculatorButtonClass = '.control-drag-handle'
                        draggedCalculatorFieldClass = '.calculator-control-list'
                    
                    }else if(mainField){

                        dragField = event.target.closest('.calculator-list');
                        draggedCalculatorClass = '.calculator'
                        draggedCalculatorButtonClass = '.drag-calculator-button'
                        draggedCalculatorFieldClass = '.calculator-list'
                        
                    }else{
                        return
                    }

                    const dragHandle = event.target.closest(draggedCalculatorButtonClass);

                    if (!dragHandle) return;

                    currentCalculator = dragHandle.closest(draggedCalculatorClass);

                    if (!currentCalculator) return;

                    isDragAllowed = true;

                    currentCalculator.setAttribute("draggable", isDragAllowed);
            })
            this.container.addEventListener('mouseup', (event) =>{
            if (!currentCalculator) return;

            if (event.target.closest(draggedCalculatorButtonClass)) {
             isDragAllowed = false;

            currentCalculator.setAttribute("draggable", isDragAllowed);

            if (!isDragging) {
            currentCalculator = null;
            }
         }

            })
            this.container.addEventListener('dragstart', (event) =>{
       
                if(!isDragAllowed){
                    event.preventDefault()
                    return
                }
                isDragging = true
                event.dataTransfer.setData("text/plain", currentCalculator.dataset.id);
    
                const dragPreview = currentCalculator.cloneNode(true);
                dragPreview.classList.add('drag-preview')
             
           
            })
            this.container.addEventListener('dragover', (event) => {
            event.preventDefault();
            const targetCalculator = event.target.closest(draggedCalculatorClass);
            if (!targetCalculator || targetCalculator === currentCalculator) return; 
       
            dragField.querySelectorAll(`${draggedCalculatorClass}.drag-target`).forEach((calculator) => {
                    if (calculator !== targetCalculator) {
                        calculator.classList.remove('drag-target');
                    }
                });

            targetCalculator.classList.add('drag-target'); 
                if(this.getMode()){
                    targetCalculator.classList.add('advansed-style');
                }
            if(!this.getMode() && draggedCalculatorFieldClass === '.calculator-control-list'){
                const targetCalculatorRect = targetCalculator.getBoundingClientRect();
            
                let position = event.clientY - targetCalculatorRect.top;
                let targetCalculatorHalfHeight = targetCalculatorRect.height / 2;
            
                targetCalculator.classList.remove('drop-before', 'drop-after');
        
                    if (position < targetCalculatorHalfHeight) {
                        targetCalculator.classList.add('drop-before');
                    } else {
                        targetCalculator.classList.add('drop-after');
                    }
            }
            if(!this.getMode() && draggedCalculatorFieldClass === '.calculator-list'){
                const targetCalculatorRect = targetCalculator.getBoundingClientRect();
            
                let position = event.clientX - targetCalculatorRect.left;
                let targetCalculatorHalfWidth = targetCalculatorRect.width / 2;
        
                targetCalculator.classList.remove('advansed-style');
                targetCalculator.classList.remove('drop-before', 'drop-after');
 
                if (position < targetCalculatorHalfWidth) {
                    targetCalculator.classList.add('drop-before');
                } else {
                    targetCalculator.classList.add('drop-after');
                }
            }

            })
            this.container.addEventListener('dragleave', (event) => {
            const targetCalculator = event.target.closest(draggedCalculatorClass);
                if (!targetCalculator) return;
                if (event.relatedTarget && targetCalculator.contains(event.relatedTarget)) {
                    return;
                }
               targetCalculator.classList.remove('drag-target', 'drop-before', 'drop-after','advansed-style')
            })
            this.container.addEventListener('drop', (event) => {

                // Simple mode
                if (this.getMode()) {

                    const calcId = event.dataTransfer.getData("text/plain");
                    const draggedCaculator = dragField.querySelector(`[data-id="${calcId}"]`);
                    const targetCaculator = event.target.closest(draggedCalculatorClass);

                    if (!draggedCaculator) return;
                    if (!targetCaculator || draggedCaculator === targetCaculator) return;

                    const fieldRect = dragField.getBoundingClientRect();

                    if (
                        event.clientX >= fieldRect.left &&
                        event.clientX <= fieldRect.right &&
                        event.clientY >= fieldRect.top &&
                        event.clientY <= fieldRect.bottom
                    ) {
                        const targetCalculatorId = targetCaculator.dataset.id;
                        const targetCaulatorRect = targetCaculator.getBoundingClientRect();

                        const isControlRow =
                            draggedCalculatorClass === '.calculator-control-row' &&
                            event.clientY > targetCaulatorRect.top &&
                            event.clientY < targetCaulatorRect.bottom;

                        const isCalculator =
                            draggedCalculatorClass === '.calculator' &&
                            event.clientX > targetCaulatorRect.left &&
                            event.clientX < targetCaulatorRect.right;

                        if (isControlRow || isCalculator) {
                            this.onDrop({
                                draggedId: calcId,
                                targetId: targetCalculatorId,
                                mode: 'swap'
                            });
                        }
                    }
                }

                // Advanced mode
                const calculatorControlListCheck =
                    !this.getMode() &&
                    draggedCalculatorFieldClass === '.calculator-control-list';

                const calculatorListCheck =
                    !this.getMode() &&
                    draggedCalculatorFieldClass === '.calculator-list';

                if (calculatorControlListCheck || calculatorListCheck) {

                    const calcId = event.dataTransfer.getData("text/plain");
                    const draggedCaculator = dragField.querySelector(`[data-id="${calcId}"]`);
                    const targetCaculator = event.target.closest(draggedCalculatorClass);

                    if (!draggedCaculator) return;
                    if (!targetCaculator || draggedCaculator === targetCaculator) return;

                    const targetCalculatorId = targetCaculator.dataset.id;

                    const fieldRect = dragField.getBoundingClientRect();

                    if (
                        event.clientX >= fieldRect.left &&
                        event.clientX <= fieldRect.right &&
                        event.clientY >= fieldRect.top &&
                        event.clientY <= fieldRect.bottom
                    ) {

                        let insertPosition;

                        if (calculatorControlListCheck) {

                            const targetCaulatorRect = targetCaculator.getBoundingClientRect();
                            const position = event.clientY - targetCaulatorRect.top;
                            const targetCaculatorWidthHapfPart = targetCaulatorRect.height / 2;

                            insertPosition = position >= targetCaculatorWidthHapfPart
                                ? 'after'
                                : 'before';

                        } else if (calculatorListCheck) {

                            const targetCaulatorRect = targetCaculator.getBoundingClientRect();
                            const position = event.clientX - targetCaulatorRect.left;
                            const targetCaculatorWidthHapfPart = targetCaulatorRect.width / 2;

                            insertPosition = position >= targetCaculatorWidthHapfPart
                                ? 'after'
                                : 'before';
                        }

                        this.onDrop({
                            draggedId: calcId,
                            targetId: targetCalculatorId,
                            mode: 'insert',
                            position: insertPosition
                        });
                    }

                    dragField.querySelectorAll(draggedCalculatorClass).forEach((calculator) => {
                        calculator.classList.remove('drop-before', 'drop-after');
                    });
                }
            });
            this.container.addEventListener('dragend', () =>{
                isDragAllowed = false
                isDragging = false;

                    if (currentCalculator) {
                    currentCalculator.setAttribute("draggable", isDragAllowed);
                        }
                    currentCalculator = null
                    if (dragField && draggedCalculatorClass) {
                    dragField.querySelectorAll(draggedCalculatorClass).forEach((calculator) => {
                        calculator.classList.remove('drag-target', 'drop-before', 'drop-after', 'advansed-style');
                    });
                }

            })  

    }

}


 