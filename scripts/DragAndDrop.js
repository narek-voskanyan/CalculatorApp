/*
function DragAndDrop(container, itemSelector, handleSelector) {

    this.container = container;
    this.itemSelector = itemSelector;
    this.handleSelector = handleSelector
  
}*/


 // TODO: connect your drag-and-drop component to both views.

         this.initDrag = function() {
            let isSimple
     
            // TODO: connect your drag-and-drop component to both views.
            // Choose how it reports the requested reorder to CalculatorApp.
            // Keep drag mechanics separate from calculator data and storage.
      
            let dragField
            let draggedCalculatorFieldClass
            let draggedCalculatorClass
            let draggedCalculatorButtonClass

            //dragable value for calculators
            let isDragAllowed = false
            //dragstart value 
            let isDragging = false
            let currentCalculator = null
    
        document.addEventListener('mousedown', (event) =>{
                const controlField = event.target.closest('.calculator-control-list');
                const mainField = event.target.closest('.calculator-list');
                isDragAllowed = true
        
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
                        
                    }
                    if(this.advansedDraggable.checked){

                    if(event.target.closest(draggedCalculatorButtonClass)){
                        event.target.closest(draggedCalculatorClass).setAttribute("draggable", isDragAllowed)
                        currentCalculator = event.target.closest(draggedCalculatorClass)
                    }


                    
                    }
                    if(!this.advansedDraggable.checked){
                    if(event.target.closest(draggedCalculatorButtonClass)){
                    
                        event.target.closest(draggedCalculatorClass).setAttribute("draggable", isDragAllowed)
                        currentCalculator = event.target.closest(draggedCalculatorClass)
                    }
                    }
            })
        document.addEventListener('mouseup', (event) =>{
                if(this.advansedDraggable.checked){
                if(!currentCalculator) return
                if(event.target.closest(draggedCalculatorButtonClass)){
                    isDragAllowed = false
                    event.target.closest(draggedCalculatorClass).setAttribute("draggable", isDragAllowed)
                    if(!isDragging){
                        currentCalculator = null
        
                    }
                }
             }                
                if(!this.advansedDraggable.checked){
                if(!currentCalculator) return
                if(event.target.closest(draggedCalculatorButtonClass)){
                    isDragAllowed = false
                    event.target.closest(draggedCalculatorClass).setAttribute("draggable", isDragAllowed)
                    if(!isDragging){
                        currentCalculator = null
        
                    }
                }
            }
            })
        document.addEventListener('dragstart', (event) =>{
            if(this.advansedDraggable.checked){
                if(!isDragAllowed){
                    event.preventDefault()
                    return
                }
                isDragging = true
                event.dataTransfer.setData("text/plain", currentCalculator.dataset.id);
    
                const dragPreview = currentCalculator.cloneNode(true);
                dragPreview.classList.add('drag-preview')
             }
            if(!this.advansedDraggable.checked){
                if(!isDragAllowed){
                    event.preventDefault()
                    return
                }
                isDragging = true
                event.dataTransfer.setData("text/plain", currentCalculator.dataset.id);
        
                const dragPreview = currentCalculator.cloneNode(true);
                dragPreview.classList.add('drag-preview')
        
            }
           
            })
        document.addEventListener('dragover', (event) => {
                
            if(this.advansedDraggable.checked){
                    event.preventDefault();
                const targetCalculator = event.target.closest(draggedCalculatorClass);
            
                if (!targetCalculator) return;
                if (!targetCalculator || targetCalculator === currentCalculator) return;
            
              
    
                dragField.querySelectorAll(`${draggedCalculatorClass}.drag-target`).forEach((calculator) => {
                    if (calculator !== targetCalculator) {
                        calculator.classList.remove('drag-target');
                    }
                });
                targetCalculator.classList.add('drag-target');
               
                targetCalculator.classList.add('advansed-style');
                
    
            }
            if(!this.advansedDraggable.checked && draggedCalculatorFieldClass === '.calculator-control-list'){
      
                event.preventDefault();
            
                const targetCalculator = event.target.closest(draggedCalculatorClass);
            
                if (!targetCalculator) return;
                if (!targetCalculator || targetCalculator === currentCalculator) return;
                const targetCalculatorRect = targetCalculator.getBoundingClientRect();
            
                let position = event.clientY - targetCalculatorRect.top;
                let targetCalculatorHalfHeight = targetCalculatorRect.height / 2;
            
                targetCalculator.classList.remove('drop-before', 'drop-after');
        
                dragField.querySelectorAll(`${draggedCalculatorClass}.drag-target`).forEach((calculator) => {
                    if (calculator !== targetCalculator) {
                        calculator.classList.remove('drag-target');
                    }
                });
                targetCalculator.classList.add('drag-target');
                    if (position < targetCalculatorHalfHeight) {
                        targetCalculator.classList.add('drop-before');
                    } else {
                        targetCalculator.classList.add('drop-after');
                    }
            }
            if(!this.advansedDraggable.checked && draggedCalculatorFieldClass === '.calculator-list'){
                event.preventDefault();
            
                const targetCalculator = event.target.closest('.calculator');
        
            
                if (!targetCalculator) return;
                if (!targetCalculator || targetCalculator === currentCalculator) return;
                const targetCalculatorRect = targetCalculator.getBoundingClientRect();
            
                let position = event.clientX - targetCalculatorRect.left;
                let targetCalculatorHalfWidth = targetCalculatorRect.width / 2;
        
                targetCalculator.classList.remove('advansed-style');
                targetCalculator.classList.remove('drop-before', 'drop-after');
        
                dragField.querySelectorAll('.calculator.drag-target').forEach((calculator) => {
                    if (calculator !== targetCalculator) {
                        calculator.classList.remove('drag-target');
                    }
                });
                targetCalculator.classList.add('drag-target');
            
    
                if (position < targetCalculatorHalfWidth) {
                    targetCalculator.classList.add('drop-before');
                } else {
                    targetCalculator.classList.add('drop-after');
                }
            }

            })
        document.addEventListener('dragleave', (event) => {
            if(this.advansedDraggable.checked){
                const targetCalculator = event.target.closest(draggedCalculatorClass);
                if (!targetCalculator) return;
                if (event.relatedTarget && targetCalculator.contains(event.relatedTarget)) {
                    return;
                }
                targetCalculator.classList.remove('drag-target');
                targetCalculator.classList.remove('advansed-style');
             }
            if(!this.advansedDraggable.checked){
                const targetCalculator = event.target.closest(draggedCalculatorClass);
                if (!targetCalculator) return;
                if (event.relatedTarget && targetCalculator.contains(event.relatedTarget)) {
                    return;
                }
                targetCalculator.classList.remove('drag-target');
                targetCalculator.classList.remove('drop-before', 'drop-after','advansed-style');
            }
            })
        document.addEventListener('drop', (event) =>{
                if(this.advansedDraggable.checked){
                const calcId = event.dataTransfer.getData("text/plain")
    
                const draggedCaculator = dragField.querySelector(`[data-id="${calcId}"]`);
                const targetCaculator = event.target.closest(draggedCalculatorClass)
                const targetCalculatorId = targetCaculator.dataset.id
                  // console.log(this.calculators.findIndex(item => item.id === calcId), "calcId")
                  // console.log(this.calculators.findIndex(item => item.id === targetCalculatorId), "targetCalculatorId")
    
                if(!draggedCaculator) return;
                if(draggedCaculator === targetCaculator) return;
    
                const fieldRect = dragField.getBoundingClientRect()
               
    
                 if(event.clientX >= fieldRect.left  && event.clientX <= fieldRect.right &&
                    event.clientY >= fieldRect.top && event.clientY <= fieldRect.bottom
                 ){
                   
                 
                    if(targetCaculator){
                        const targetCaulatorRect = targetCaculator.getBoundingClientRect()
    
                       
                        const ids = Array.from(
                            dragField.querySelectorAll(`${draggedCalculatorClass}[data-id]`),
                            el => el.dataset.id
                          );
                       const draggedCaculatorNumber = ids.indexOf(calcId)
                       const targetCaculatorNumber = ids.indexOf(targetCaculator.dataset.id)
                       /*
                       const [item]  =  this.calculators.splice(calcId, 0)
                       this.calculators.splice(targetCaculatorNumber, 0, item)
                          console.log('sssssss', this.calculators)
                  */
                       

                    

                    if(draggedCalculatorClass === '.calculator-control-row'){

                            if(targetCaculatorNumber + 1  === draggedCaculatorNumber ){
                                targetCaculator.before(draggedCaculator)
                                return    
                            }
    
    
                    if(event.clientY > targetCaulatorRect.top && event.clientY < targetCaulatorRect.bottom){
                            targetCaculator.after(draggedCaculator)
                            return
                    }
                    }else if(draggedCalculatorClass === '.calculator'){
                          
                                if(targetCaculatorNumber + 1  === draggedCaculatorNumber){
                                    targetCaculator.before(draggedCaculator)
                                    return

                                }
                                if(event.clientX > targetCaulatorRect.left && event.clientX < targetCaulatorRect.right){
                                    targetCaculator.after(draggedCaculator)
                                    return
                                }
                    }
                    }else{
    
                        
                        const allCaculators = Array.from(dragField.querySelectorAll(draggedCalculatorClass)).filter(item => item.dataset.id !== draggedCaculator.dataset.id)
                        const lastCalculator = allCaculators[allCaculators.length - 1]
                        if(allCaculators.length == 0) return
                        const lastCalculatorRect = lastCalculator.getBoundingClientRect()
                        
                        if(draggedCalculatorClass === '.calculator-control-row'){
                           
                            if(event.clientY > lastCalculatorRect.bottom){
                            dragField.append(draggedCaculator)
                            return
                        }
    
                    
    
                     for( let i = 0; i < allCaculators.length -1; i ++){
                            const caculatorRect = allCaculators[i].getBoundingClientRect()
            
                            if(caculatorRect.bottom < event.clientY){
                                allCaculators[i].after(draggedCaculator)
                                return
                            } else if(event.clientY < caculatorRect.top){
                                dragField.prepend(draggedCaculator)
                            return
                        }
                     }
    
                        }else if(draggedCalculatorClass === '.calculator'){
                            if(event.clientX > lastCalculatorRect.right){
                                dragField.append(draggedCaculator)
                                return
                            }
        
                            for( let i = 0; i < allCaculators.length -1; i ++){
                                const caculatorRect = allCaculators[i].getBoundingClientRect()
                
                                if(caculatorRect.right < event.clientX){
                                    allCaculators[i].after(draggedCaculator)
                                    return
                                } else if(event.clientX < caculatorRect.left){
                                dragField.prepend(draggedCaculator)
                                return
                            }
                         }
                        }
                    }
                 }

                }

                
                if(!this.advansedDraggable.checked  && draggedCalculatorFieldClass === '.calculator-control-list'){
                const calcId = event.dataTransfer.getData("text/plain")

                const draggedCaculator = dragField.querySelector(`[data-id="${calcId}"]`);
                const targetCaculator = event.target.closest(draggedCalculatorClass)
                   
        
        
                if(!draggedCaculator) return;
                if(draggedCaculator === targetCaculator) return;
        
                const fieldRect = dragField.getBoundingClientRect()
        
        
                 if(event.clientX >= fieldRect.left  && event.clientX <= fieldRect.right &&
                    event.clientY >= fieldRect.top && event.clientY <= fieldRect.bottom
                 ){
                    
                    if(targetCaculator){
                        const targetCaulatorRect = targetCaculator.getBoundingClientRect()
        
                        let position = event.clientY - targetCaulatorRect.top
        
                        let targetCaculatorWidthHapfPart = targetCaulatorRect.height / 2
        

                        if(position >= targetCaculatorWidthHapfPart){
                            targetCaculator.after(draggedCaculator)
                        }else{
                            targetCaculator.before(draggedCaculator)
                        }
                
                    }else{
        
                        const allCaculators = Array.from(dragField.querySelectorAll(draggedCalculatorClass)).filter(item => item.dataset.id !== draggedCaculator.dataset.id)
                        
                        const lastCalculator = allCaculators[allCaculators.length - 1]
        
                        if(allCaculators.length == 0) return
                        const lastCalculatorRect = lastCalculator.getBoundingClientRect()
        
                        
        
                        if(event.clientY > lastCalculatorRect.button){
        
        
                            dragField.append(draggedCaculator)
                            return
                        }
        
                        for( let i = 0; i < allCaculators.length -1; i ++){
                            const caculatorRect = allCaculators[i].getBoundingClientRect()
            
                            if(caculatorRect.button < event.clientY){
                                allCaculators[i].after(draggedCaculator)
                                return
                            } else if(event.clientY < caculatorRect.top){
                                dragField.prepend(draggedCaculator)
                            return
                        }
                     }
                    }
                 }
        
          
                 dragField.querySelectorAll(draggedCalculatorClass).forEach((calculator) => {
                    calculator.classList.remove('drop-before', 'drop-after');
                });
                }
                if(!this.advansedDraggable.checked && draggedCalculatorFieldClass === '.calculator-list'){

                    const calcId = event.dataTransfer.getData("text/plain")
            
                        const draggedCaculator = dragField.querySelector(`[data-id="${calcId}"]`);
                        const targetCaculator = event.target.closest('.calculator')
                        if(!draggedCaculator) return;
                        if(draggedCaculator === targetCaculator) return;
            
                        const fieldRect = dragField.getBoundingClientRect()
            
            
              
            
                         if(event.clientX >= fieldRect.left  && event.clientX <= fieldRect.right &&
                            event.clientY >= fieldRect.top && event.clientY <= fieldRect.bottom
                         ){
            
                            if(targetCaculator){
            
                                const targetCaulatorRect = targetCaculator.getBoundingClientRect()
                                let position = event.clientX - targetCaulatorRect.left
            
                                let targetCaculatorWidthHapfPart = targetCaulatorRect.width / 2
            
                                if(position >= targetCaculatorWidthHapfPart){
                                    targetCaculator.after(draggedCaculator)
                                }else{
                                    targetCaculator.before(draggedCaculator)
                                }
                          
                            }else{
                                const allCaculators = Array.from(dragField.querySelectorAll(".calculator")).filter(item => item.dataset.id !== draggedCaculator.dataset.id)
                                
                                const lastCalculator = allCaculators[allCaculators.length - 1]
            
                                if(allCaculators.length == 0) return
                                const lastCalculatorRect = lastCalculator.getBoundingClientRect()
            
                                if(event.clientX > lastCalculatorRect.right){
                                    dragField.append(draggedCaculator)
                                    return
                                }
            
                                for( let i = 0; i < allCaculators.length -1; i ++){
                                    const caculatorRect = allCaculators[i].getBoundingClientRect()
                    
                                    if(caculatorRect.right < event.clientX){
                                        allCaculators[i].after(draggedCaculator)
                                        return
                                    } else if(event.clientX < caculatorRect.left){
                                        dragField.prepend(draggedCaculator)
                                    return
                                }
                             }
                            }
                         }
                         dragField.querySelectorAll('.calculator').forEach((calculator) => {
                            calculator.classList.remove('drop-before', 'drop-after');
                            
                            
                    });
                }

            })
        document.addEventListener('dragend', (event) =>{
                isDragAllowed = false
                isDragging = false;
                if(this.advansedDraggable.checked){
                    event.target.closest(draggedCalculatorClass).setAttribute("draggable", isDragAllowed)
                    currentCalculator = null
                    dragField.querySelectorAll(draggedCalculatorClass).forEach((calculator) => {
                        calculator.classList.remove('drag-target', 'advansed-style');
                    });
                    if(draggedCalculatorClass === '.calculator-control-row'){
                        this.moveCalculator(true)
                    }else if(draggedCalculatorClass === '.calculator'){
                        this.moveCalculator()
                    }
                }
                if(!this.advansedDraggable.checked){
                    event.target.closest(draggedCalculatorClass).setAttribute("draggable", isDragAllowed)
                    currentCalculator = null
                    dragField.querySelectorAll(draggedCalculatorClass).forEach((calculator) => {
                        calculator.classList.remove('drag-target', 'drop-before', 'drop-after', 'advansed-style');
                    });
                    if(draggedCalculatorClass === '.calculator-control-row'){
                        this.moveCalculator(true)
                    }else if(draggedCalculatorClass === '.calculator'){
                        this.moveCalculator()
                    }
                } 
                          
            })    
        };