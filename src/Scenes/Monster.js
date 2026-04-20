class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;
        this.eyesY = 300;
        this.eyesX = 315;
        this.armY = 370;
        this.armX = 400;

        this.sKey = null;
        this.fKey = null;
        this.aKey = null;
        this.dKey = null;
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");

        my.sprite.eye1 = this.add.sprite(this.bodyX - 20, this.eyesY, "monsterParts", "eye_angry_red.png");
        my.sprite.eye2 = this.add.sprite(this.bodyX + 20, this.eyesY, "monsterParts", "eye_angry_red.png");

        my.sprite.smileMouth = this.add.sprite(this.bodyX, this.bodyY + 70, "monsterParts", "mouth_closed_happy.png");
        my.sprite.fangMouth = this.add.sprite(this.bodyX, this.bodyY + 70, "monsterParts", "mouthF.png");
        my.sprite.fangMouth.visible = false;

        my.sprite.leftArm = this.add.sprite(this.bodyX - 90, this.armY, "monsterParts", "arm_yellowA.png");
        my.sprite.leftArm.flipX = true;

        my.sprite.rightArm = this.add.sprite(this.bodyX + 90, this.armY, "monsterParts", "arm_yellowA.png");
        my.sprite.leftArm.depth = -1;
        my.sprite.rightArm.depth = -1;

        my.sprite.leftLeg = this.add.sprite(this.bodyX - 35, this.bodyY + 110, "monsterParts", "leg_greenA.png");
        my.sprite.leftLeg.flipX = true;

        my.sprite.rightLeg = this.add.sprite(this.bodyX + 35, this.bodyY + 110, "monsterParts", "leg_greenA.png");
        my.sprite.leftLeg.depth = -1;
        my.sprite.rightLeg.depth = -1;

        my.sprite.leftHorn = this.add.sprite(this.bodyX - 45, this.bodyY - 95, "monsterParts", "detail_red_horn_large.png");
        my.sprite.leftHorn.flipX = true;

        my.sprite.rightHorn = this.add.sprite(this.bodyX + 45, this.bodyY - 95, "monsterParts", "detail_red_horn_large.png");

    
        this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
}
        

    update() {
        let my = this.my;

    if (Phaser.Input.Keyboard.JustDown(this.sKey)) {
        my.sprite.smileMouth.visible = true;
        my.sprite.fangMouth.visible = false;
    }

    if (Phaser.Input.Keyboard.JustDown(this.fKey)) {
        my.sprite.smileMouth.visible = false;
        my.sprite.fangMouth.visible = true;
    }

    if (this.aKey.isDown && !this.dKey.isDown) {
        for (let part in my.sprite) {
            my.sprite[part].x -= 2;
        }
    }

    if (this.dKey.isDown && !this.aKey.isDown) {
        for (let part in my.sprite) {
            my.sprite[part].x += 2;
        }
    }

       
    }
}