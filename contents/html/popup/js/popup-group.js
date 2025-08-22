/*<홈 화면>*/
DEV=(function(){
	
	var mPath='../../com/datas/groups/';
	
	var mIsContent=false;
	
	var mOriginInfo, mOriginStep;
	var mStepList;
	var mStepIdx;
	
	/*======================*/
	/* 초기 설정*/
	/*======================*/
	
	/**
	 * 화면 네비 설정하기 
	 */
	function startPopup(){
				
		clearPlugins();
		/*화면 불러오기*/
		loadContent();
		/*이벤트 시작하기*/
		startEvents();
	};

	/**
	 * 화면 변경하기 
	 */
	function loadContent(){
		
		UTIL.query('#screen').attr('data-lesson',parseInt(USER.depths[0])+1);
		/*페이지*/
		var $page=UTIL.query('#page').attr('data-page',USER.page);
		UTIL.query('#screen').attr('data-page',USER.page);
		$page.query('.page').text(USER.page);
		
		/*컨텐츠 정보*/
		var ol=DATAS.index[USER.depths[0]];
		if(ol){
			/*lesson*/
			var $d1=UTIL.query('[data-path="lesson"]');
			$d1.innerHTML='<span class="icon">'+ol.icon+'</span> <span>'+ol.title+'</span>';
			/*chapter*/
			var oc=ol.list[USER.depths[1]];
			if(oc){
				var $d2=UTIL.query('[data-path="chapter"]');
				$d2.innerHTML='<span class="icon">'+oc.icon+'</span> <span>'+oc.title+'</span>';
				/*corner*/
				var on=oc.list[USER.depths[2]];
				if(on){
					var $d3=UTIL.query('[data-path="corner"]');
					$d3.innerHTML='<span class="icon">'+on.icon+'</span> <span>'+on.title+'</span>';
				};
			};
			/* 페이지 유형별 헤더 수정 (예시답안 대상 페이지에만 적용) */
			try{
				var pageNumber=parseInt(USER.page,10);
				if(!isNaN(pageNumber) && isTargetPage(pageNumber)){
					var pageType=getPageType(pageNumber);
					var $chapter=UTIL.query('[data-path="chapter"]');
					var $corner=UTIL.query('[data-path="corner"]');
					if(pageType==='세상 속으로' || pageType==='대단원 마무리'){
						/* 2단 헤더: 중단원/소단원 텍스트 제거 */
						clearPathElement($chapter);
						clearPathElement($corner);
						/* 색상 통일은 대단원 마무리만 적용 */
						if(pageType==='대단원 마무리'){
							if($chapter){
								$chapter.classList.add('unify-daedan');
								if($chapter.parentElement){$chapter.parentElement.classList.add('unify-daedan');}
							}
							if($corner){
								$corner.classList.add('unify-daedan');
								if($corner.parentElement){$corner.parentElement.classList.add('unify-daedan');}
							}
						}
					}else if(pageType==='중단원 마무리' || pageType==='수행 활동'){
						/* 3단 유지, 소단원만 제거 */
						clearPathElement($corner);
					}
				}
			}catch(e){}
		};
		
		var dp=(USER.depths[0]+1)+'-'+(USER.depths[1]+1)+'-'+(USER.depths[2]+1);
		var src='../popup-view/'+dp+'/'+USER.group+'/index.html';
		
		/*객체*/
		var $view=UTIL.query('#body');
		
		/*iframe 추가하기 */
		var $ifr=document.createElement("iframe");
		$ifr.css('opacity',0);
		/*iframe 로드 완료 확인*/
		UTIL.iframe.load($ifr, src, function($ifr){
			
			UTIL.iframe.unselectRemove($view, $ifr.attr('name'));
			
			$ifr.css('opacity',1);
			
			/*플러그인 정보 교체*/
			changePlugins();
		});
		
		$view.append($ifr);
	};

	/* 상단 경로요소의 아이콘/텍스트 제거 */
	function clearPathElement($el){
		if(!$el){return;}
		var spans=$el.querySelectorAll('span');
		if(spans&&spans.length>0){spans[0].textContent='';}
		if(spans&&spans.length>1){spans[1].textContent='';}
	}

	/* 예시답안 대상 페이지 여부 */
	function isTargetPage(pageNumber){
		var targetPages={
			'세상 속으로':[81,137,207,231],
			'대단원 마무리':[138,208,232],
			'수행 활동':[35,49,65,79,101,119,135,155,171,187,229],
			'중단원 마무리':[34,48,64,78,100,118,134,154,170,186,204,228]
		};
		for(var type in targetPages){
			if(targetPages[type].indexOf(pageNumber)>-1){return true;}
		}
		return false;
	}

	/* 페이지 유형 반환 */
	function getPageType(pageNumber){
		var targetPages={
			'세상 속으로':[81,137,207,231],
			'대단원 마무리':[138,208,232],
			'수행 활동':[35,49,65,79,101,119,135,155,171,187,229],
			'중단원 마무리':[34,48,64,78,100,118,134,154,170,186,204,228]
		};
		for(var type in targetPages){
			if(targetPages[type].indexOf(pageNumber)>-1){return type;}
		}
		return null;
	}
	
	function startEvents(){
		
		UTIL.query('#page',true).on('click',function(){
			USER.sandParent(USER.id.ebook);
		});
		UTIL.query('#nav button',true).on('click',function(){
			switch(this.attr('data-type')){
				case 'save':
					saveMyClass();
				break;
				case 'tools':
					UTIL.change.showHide(UTIL.query('#tools'));
				break;
			};
		});
	};
	
	function saveMyClass(){
		
		var regist=USER.project+'.plugin.study.info';
		
		var v=USER.depths.join('-')+'◈'+USER.group+'◈'+USER.page;
		
		EXE.saveValue(regist,v);
		
		alert('진도 저장이 되었습니다.');
	};
	
	/*======================*/
	/* 플러그 인*/
	/*======================*/
	
	function changePlugins(){
		PLUGINS.change('content',{
			type:USER.mode,
			depths:USER.depths,
			group:USER.group/*end*/
		});
	};
	function clearPlugins(){
		PLUGINS.change('clear');
	};
	function startPlugins(){
		/*플러그인 기능 시작하기*/
		PLUGINS.start(
			document.querySelector('#screen'),
			function(type,datas){
				switch(type){
					case 'btns':
						UTIL.change.showHide(UTIL.query('#tools'));
					break;
					case 'plugin':
						pluginEvents(datas);
					break;
				};
			}/*end*/
		);
		function pluginEvents(datas){
			switch(datas.messageMode){
				case 'gotoContent':
					TURN.gotoPage(datas);
				break;
			};
		};
	};
return{
	ready:function(){
		/*파일 초기 위치 조정*/
		EXE.root('../../');
		EXE.appType(USER.appType,'');
		/*사용자 데이터 초기화*/
		USER.init(USER.id.popup);
		/*데이터 전달 받기*/
		UTIL.message.listener(function(event){
			var obj=event.data;
			if(obj&&obj.messageMode=='popup'){
				switch(obj.messageType){
					case 'setPage':
						if(obj.page){
							var $page=document.querySelector('#page');
							$page.attr('data-page',obj.page);
							var $span=$page.querySelector('span');
							$span.text(obj.page);
						};
					break;
				};
			};
		});
	},
	load:function(){
		/*플러그인*/
		startPlugins();
		/*상단 인덱스 네비 설정*/
		startPopup();
	},
	unload:function(){}
};
}()); UTIL.init(DEV);
