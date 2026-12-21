export default class MouseDragAndDrop{
        constructor(container, onDrop, getMode) {
        this.container = container;
        this.onDrop = onDrop;
        this.getMode = getMode;
    }

    init() {
        console.log('INIT STARTED');
        let dragElement = null;
        let draggedId = null;
        let startX = 0;
        let startY = 0;
        let isDragging = false;
        let isMouseDown = false;
        let clone = null
        let offsetX = 0;
        let offsetY = 0;
        let rect = null
        let currentTarget = null;
        let targetElement = null
        let isAdvanceOn = false
        let insertPosition

    this.container.addEventListener('mousedown', (event) => {
            const dragHandle = event.target.closest(
                '.drag-calculator-button, .control-drag-handle'
            );
        if(!dragHandle) return
                dragElement = event.target.closest(
                '.calculator, .calculator-control-row'
            )

        if(!dragElement) return
            draggedId = dragElement.dataset.id
            startX = event.clientX;
            startY = event.clientY;

             rect = dragElement.getBoundingClientRect();

            offsetX = event.clientX - rect.left;
            offsetY = event.clientY - rect.top;

            isMouseDown = true

            isAdvanceOn = this.getMode()

             console.log("IS advanse on? ", isAdvanceOn )


        
    })

    this.container.addEventListener('mousemove', (event) => {
        
        if (!isMouseDown) return;
        
        const elementUnderMouse = document.elementFromPoint(
            event.clientX,
            event.clientY
        );

        targetElement = elementUnderMouse?.closest(
            '.calculator, .calculator-control-row'
        );


        if(isAdvanceOn && targetElement){
           
            if(targetElement.classList.contains('calculator')){
                const targetCalculatorRect = targetElement.getBoundingClientRect()
                

                const position = event.clientX - targetCalculatorRect.left;

                let targetCalculatorWidthHalfPart = targetCalculatorRect.width/2
                insertPosition = position >= targetCalculatorWidthHalfPart
                                ? 'after'
                                : 'before';
             






            }else if(targetElement.classList.contains('calculator-control-row')){
                    const targetCalculatorRect = targetElement.getBoundingClientRect();
                    const position = event.clientY - targetCalculatorRect.top;
                    const targetCalculatorWidthHalfPart = targetCalculatorRect.height / 2;

                    insertPosition = position >= targetCalculatorWidthHalfPart
                        ? 'after'
                        : 'before';

        

            }
        }

        

        const deltaX = event.clientX - startX;
        const deltaY = event.clientY - startY;

        if (!isDragging && (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5)) {
            isDragging = true;

            clone = dragElement.cloneNode(true);

            clone.classList.add('drag-preview');
            clone.classList.remove('drag-target', 'drop-before', 'drop-after');

            document.body.appendChild(clone);


            clone.style.width = `${rect.width}px`;
            clone.style.height = `${rect.height}px`;
        }

        if (isDragging && clone) {
            clone.style.left = `${event.clientX - offsetX}px`;
            clone.style.top = `${event.clientY - offsetY}px`;
        }

    

  if (targetElement !== currentTarget) {

    if (currentTarget) {
        currentTarget.classList.remove(
            'drag-target',
            'drop-before',
            'drop-after'
        );
    }

    currentTarget = targetElement;
}


if (targetElement && targetElement !== dragElement) {

            if (isAdvanceOn) {

                targetElement.classList.remove('drag-target');

                targetElement.classList.toggle(
                    'drop-before',
                    insertPosition === 'before'
                );

                targetElement.classList.toggle(
                    'drop-after',
                    insertPosition === 'after'
                );

            } else {

                targetElement.classList.remove('drop-before', 'drop-after');

                targetElement.classList.add('drag-target');
            }
}


    });

    this.container.addEventListener('mouseup', () =>{

        if(clone){
            clone.remove()
            console.log("Shanqaq")
        }

        if (isDragging && targetElement && targetElement !== dragElement) {
            const targetId = targetElement.dataset.id;


            if(isAdvanceOn){
                this.onDrop({
                    draggedId,
                    targetId,
                    mode: 'insert',
                    position: insertPosition
                    });
            }else{
                
           this.onDrop({
                draggedId,
                targetId,
                mode: 'swap'
            });

            }

        }


        if(targetElement){
            targetElement.classList.remove('drag-target');
        }

          isDragging = false;
          isMouseDown = false;
          dragElement = null;
          draggedId = null;
          currentTarget = null;
          targetElement = null;

          startX = 0;
          startY = 0;
        
          clone = null

    })


    }
}