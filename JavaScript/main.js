// document.addEventListener("DOMContentLoaded", function() {
//     createTable(buildings);
// });

document.addEventListener("DOMContentLoaded", function() {
    createTable(cities, 'list');
    dataForm = document.querySelector('form');
    dataFormSort = document.getElementById('sort');
    selects = document.querySelectorAll('select');
    setSortSelects(cities[0], dataFormSort);

    document.getElementById('searchBtn').addEventListener("click", function() {
        //console.log('open');
        clearSort(cities,'list',document.getElementById('sort'));
        filterTable(cities,'list',dataForm);
    });

    document.getElementById('clearBtn').addEventListener("click", function() {
        //console.log('clear');
        clearSort(cities,'list',document.getElementById('sort'));
        clearFilter(cities,'list',dataForm);
    });

    document.getElementById('sortBtn').addEventListener("click", function() {
        //console.log('sort');
        sortTable('list',dataFormSort);
    });

    document.getElementById('clearSortBtn').addEventListener("click", function() {
        //console.log('clear');
        clearSort(cities,'list',dataFormSort);
    });

    selects.forEach((select, index) => {
        select.addEventListener('change', function() {
            
            const nextSelect = selects[index + 1];
            if (nextSelect) {
                changeNextSelect(this, nextSelect.id);
            } 
        });
    });
    
});

const createOption = (str, val) => {
    let item = document.createElement('option');
    item.text = str;
    item.value = val;
    return item;
}


const setSortSelect = (arr, sortSelect) => {
    
    sortSelect.append(createOption('Нет', 0));
     arr.forEach((item, index) => {
        sortSelect.append(createOption(item, index + 1));
    });
}

const setSortSelects = (data, dataForm) => { 

    const head = Object.keys(data);

    const allSelect = dataForm.getElementsByTagName('select');
    Array.from(dataForm.elements).forEach(item => {
        setSortSelect(head, item);
    });
    for (let i = 0; i < allSelect.length; i++) {
        allSelect[i].disabled = i != 0 ? true : false;
    }
}

const changeNextSelect = (curSelect, nextSelectId) => {
    
    let nextSelect = document.getElementById(nextSelectId);
    const selects = document.querySelectorAll('select');
    const selectsArray = Array.from(selects);
    
    console.log(curSelect.value);
    
    if (!nextSelect) return;
    
    const firstSelect = selectsArray[0];
    
    nextSelect.disabled = false;
    nextSelect.innerHTML = firstSelect.innerHTML;
    
    if (curSelect.value != 0) {
        const currentIndex = selectsArray.indexOf(curSelect);
        
        selectsArray.forEach(select =>  {
            if (select.value != 0) {
                const optionRemove = Array.from(nextSelect.options).find(option => option.value === select.value);
                if (optionRemove) {
                    optionRemove.remove();
                }
            }
        });
        
    } else {
        
        nextSelect.disabled = true;
        nextSelect.value = '0';
    }
    const nextIndex = selectsArray.indexOf(nextSelect) + 1;
    if (nextIndex < selectsArray.length) {
        const nextNextSelect = selectsArray[nextIndex];
        if (nextNextSelect) {
            changeNextSelect(nextSelect, nextNextSelect.id);
        }
    }
}