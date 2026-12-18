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



        
        })

this.container.addEventListener('mousemove', (event) => {
    if (!isMouseDown) return;

    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;

    if (!isDragging && (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5)) {
        isDragging = true;

        clone = dragElement.cloneNode(true);

        clone.classList.add('drag-preview');

        document.body.appendChild(clone);


        clone.style.width = `${rect.width}px`;
        clone.style.height = `${rect.height}px`;
    }

    if (isDragging && clone) {
        clone.style.left = `${event.clientX - offsetX}px`;
        clone.style.top = `${event.clientY - offsetY}px`;
    }
        const elementUnderMouse = document.elementFromPoint(
        event.clientX,
        event.clientY
    );

     targetElement = elementUnderMouse?.closest(
        '.calculator, .calculator-control-row'
    );

    if (targetElement !== currentTarget) {

    if (currentTarget) {
        currentTarget.classList.remove('drag-target');
    }

    if (targetElement && targetElement !== dragElement) {
        targetElement.classList.add('drag-target');
    }

    currentTarget = targetElement;
}

});

    this.container.addEventListener('mouseup', () =>{

       console.log("clone", clone)
        if(clone){
            clone.remove()
            console.log("Shanqaq")
        }

        if (isDragging && targetElement && targetElement !== dragElement) {
            const targetId = targetElement.dataset.id;

           this.onDrop({
                draggedId,
                targetId,
                mode: 'swap'
            });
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