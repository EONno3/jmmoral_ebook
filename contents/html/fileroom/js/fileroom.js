/*<홈 화면>*/
DEV=(function(){
	
	var mPath='';
	var mDp;
	var mIdx=0;
	var _V;
	function initFileroom(){
		//mDp=USER.depths;
		
		mDp=[0,0,0];
		
		/*console.log(mDp);*/
		
		_V=UTIL.query('#view');
		
		if(typeof FILES != 'undefined'){
			D1(FILES);
		};
	};
	/*D1*/
	function D1(a1){
		
		var id=mDp[0];
		
		var _d1=UTIL.query('#view>.view-1>[data-dp="1"]');
		_d1.empty();
		
		if(!a1||!a1.list) return;
		
		var _li;
		
		UTIL.forIn(a1.list,function(b1,b2){
			
			_li=document.createElement('li');
			_li.attr('data-idx',b2);
			
			_li.innerHTML='<p><span data-icon="'+b1.icon+'">'+b1.icon+'</span> '
						+'<span>'+b1.title+'</span></p>';
						
			_d1.append(_li);
			
			if(id==b2){
				_li.addClass('on');
				D2(b1);
			}else{
				_li.removeClass('on');
			};
			_li.on('click',onClick);
		});
		
		function onClick(){
			
			_d1.query('>li.on',true).removeClass('on');
			this.addClass('on');
			
			var idx=parseInt(this.attr('data-idx'));
			
			mDp[idx,0,0];
			
			D2(a1.list[idx]);
		};
	};
	/*D2*/
	function D2(a1){console.log('D2');
	
		var _d2=UTIL.query('#view>.view-2>[data-dp="2"]');
		_d2.empty();
		
		if(!a1||!a1.list) return;
		
		var id=mDp[1];
		var _li;
		
		UTIL.forIn(a1.list,function(b1,b2){
			
			_li=document.createElement('li');
			_li.attr('data-idx',b2);
			_li.innerHTML='<p><span data-icon="'+b1.icon+'">'+b1.icon+'</span></p>';
			
			_d2.append(_li);
			
			/*D3*/
			if(id==b2){
				_li.addClass('on');
				D3(b1);
			}else{
				_li.removeClass('on');
			};
			
			_li.on('click',onClick);
		});
		
		function onClick(){
			_d2.query('>li.on',true).removeClass('on');
			this.addClass('on');
			
			var idx=parseInt(this.attr('data-idx'));
			D3(a1.list[idx]);
		};
	};
	
	/*D2*/
	function D3(a1){console.log('D3');
		
		var _d3=UTIL.query('#view>.view-3>[data-dp="3"]');
		_d3.empty();
		
		if(!a1||!a1.list) return;
		
		var _cp=UTIL.query('#view>.view-3>.chapter');
		var _icon=_cp.query('[data-icon]');
			_icon.attr('data-icon',a1.icon);
			_icon.text(a1.icon+'');
		var _title=_cp.query('.title');
			_title.text(a1.title);
		var _download=_cp.query('[data-download]');
			_download.attr('data-download',a1.download);
			_download.off().on('click',onAll);
		var _li;
		UTIL.forIn(a1.list,function(b1,b2){
			
			if(b1.title){
				_li=document.createElement('li');
				_li.attr('data-idx',b2);
				_li.innerHTML='<p><span>'+b1.title+'</span></p>';
				
				_d3.append(_li);
				
				_V.removeClass('common');
			}else{
				_li=null;
				if(a1.list.length==1){
					_V.addClass('common');
				}else{
					_V.removeClass('common');
				};
			};
			
			/*D4*/
			if(mIdx==b2){
				if(_li) _li.addClass('on');
				D4(b1);
			}else{
				if(_li) _li.removeClass('on');
			};
			
			if(_li) _li.on('click',onClick);
		});
		
		function onAll(){
			
			var url=this.attr('data-download');
			console.log('onAll url: ',url);
			if(url){
				if(typeof EXE!='undefined') EXE.download(url);
			};
		};
		
		function onClick(){
			_d3.query('>li.on',true).removeClass('on');
			this.addClass('on');
			
			var idx=parseInt(this.attr('data-idx'));
			D4(a1.list[idx]);
		};
	};
	
	/*D4*/
	function D4(a1){console.log('D4');
		var _d4=UTIL.query('#view>.view-4>[data-dp="4"]');
		_d4.empty();
		
		if(!a1.list) return;
		
		var _li;
		var html='';
		UTIL.forIn(a1.list,function(b1,b2){
			
			_li=document.createElement('li');
			_li.attr('data-idx',b2);
			html='<p>';
				if(b1.icon=='image'){
					_li.addClass('image');
					/*console.log(FILES.path+b1.list[0].url);*/
					html+='<span data-icon="image"><img src="'+FILES.path+b1.list[0].url+'" /></span>';
				};
				html+='<span class="title">'+b1.title+'</span>';
			html+='</p>';
			_li.innerHTML=html;
			
			_d4.append(_li);
			
			D5(b1,_li);
		});
		
		function D5(b1,b2){
			
			var _ul=document.createElement('ul');
			b2.append(_ul);
			
			var _li,_btn;
			UTIL.forIn(b1.list,function(b1,b2){
				
				_li=document.createElement('li');
				_ul.append(_li);
				
				_btn=document.createElement('button');
				_btn.attr('data-icon',b1.icon);
				_btn.attr('data-url',b1.url);
				_btn.text('다운로드');
				_btn.on('click',onClick);
				_li.append(_btn);
			});
		
		};
		
		function onClick(){
			
			var icon=this.attr('data-icon');
			var url=this.attr('data-url');
			console.log('url: ',url);
			if(url){
				if(typeof EXE!='undefined') EXE.downloadFile(url);
			};
		};
	};
	
	
	function startFileroom(){
		
		UTIL.query('[data-btn="close"]').on('click',function(){
			USER.sandParent(USER.from,{from:USER.from});
		});
	};
	
return{
	ready:function(){
		/*사용자 데이터 초기화*/
		EXE.root('../../../contents/', 'contents/');
		EXE.appType(USER.appType,'');
		if(!EXE.is()){
			document.querySelector('body').addClass('web');
		};
		/*사용자 데이터 초기화*/
		USER.init(USER.id.fileroom);
		/*자료실 설정*/
		initFileroom();
	},
	load:function(){
		/*자료실 시작하기*/
		startFileroom();
	},
	unload:function(){}
};
}()); UTIL.init(DEV);
